
const express = require("express");
const router = express.Router();

const {
    getAllStudents,
    createStudent,
    patchStudent
} = require("../controllers/student.controller");
const {
    validateStudent,
    validatePatchStudent
} = require("../middlewares/validate_student.middleware");

// const { validateStudentId } = require("../middlewares/validateStudentId.middleware");

const upload = require("../middlewares/multer.middleware");

// GET All Students
router.get("/", getAllStudents);

// POST Create Student
router.post("/", upload.single("profileImage"), validateStudent, createStudent);
// PUT Update Student
// router.put("/:id", validateStudent, upload.single("profileImage"), validateStudent, updateStudent);

// PATCH Update Selected Details
router.patch("/:id", validatePatchStudent, upload.single("profileImage"), patchStudent);

// DELETE Student
//router.delete("/:id", validateStudent, deleteStudent);

module.exports = router;
