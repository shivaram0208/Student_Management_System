const mongoose = require("mongoose");
const Student = require("../models/Student.model");
const cloudinary = require("../config/cloudinary");
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const upload_to_cloudinary = (file_buffer) => {
    return new Promise((resolve, reject) => {

        const upload_stream = cloudinary.uploader.upload_stream(
            {
                folder: "student_profiles",
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        );

        upload_stream.end(file_buffer);
    });
};

// Get All Students
const getAllStudents = async (req, res, next) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });

    } catch (error) {
        next(error);
    }
};

// Create Student

const createStudent = async (req, res, next) => {
    let imageUploadResult = null;

    try {
        const { name, course, year } = req.body;

        if (req.file) {
            imageUploadResult = await upload_to_cloudinary(req.file.buffer);
        }

        const newStudent = await Student.create({
            name,
            course,
            year,
            profileImage: imageUploadResult ? imageUploadResult.secure_url : null,
            imagePublicId: imageUploadResult ? imageUploadResult.public_id : null
        });
        console.log("Sending response with status:", 201);
        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: newStudent
        });

    } catch (error) {

        if (imageUploadResult && imageUploadResult.public_id) {
            await cloudinary.uploader.destroy(imageUploadResult.public_id).catch(console.error);
        }

        next(error);
    }
};

// Patch Student


// Patch Student

const patchStudent = async (req, res, next) => {
    let imageUploadResult = null;

    try {
        const { id } = req.params;

        const updateData = { ...req.body };

        // Convert year into number
        if (updateData.year !== undefined) {
            updateData.year = Number(updateData.year);
        }

        // Upload image if provided
        if (req.file) {
            imageUploadResult = await upload_to_cloudinary(req.file.buffer);

            updateData.profileImage = imageUploadResult.secure_url;
            updateData.imagePublicId = imageUploadResult.public_id;
        }

        // Update only the specified fields using ID
        const updatedStudent = await Student.findByIdAndUpdate(
            id,
            { $set: updateData },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!updatedStudent) {
            if (imageUploadResult) {
                await cloudinary.uploader.destroy(imageUploadResult.public_id);
            }

            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            data: updatedStudent
        });

    } catch (error) {

        if (imageUploadResult) {
            await cloudinary.uploader.destroy(imageUploadResult.public_id)
                .catch(console.error);
        }

        next(error);
    }
};



module.exports = {
    getAllStudents,
    createStudent,
    patchStudent
};