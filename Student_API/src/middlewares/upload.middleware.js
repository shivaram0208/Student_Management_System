const multer = require('multer');
const path = require('path');
const storage = multer.memoryStorage();
const allowed_extentions = ['.jpg', '.jpeg', '.png', '.webp'];
const fileFilter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const allowed_types = ['image/jpeg', 'image/png', 'image/webp'];
    if(allowed_extentions.includes(extension) && allowed_types.includes(file.mimetype)){
        cb(null, true);
    } else {
        cb(new Error('Only .jpg, .jpeg, .png, .webp type images are allowed'));
    }
    const upload = multer({
        storage: storage,
        limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
        files : 1
    });
    module.exports = upload;
}