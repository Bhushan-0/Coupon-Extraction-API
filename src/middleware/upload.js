// const fs = require("fs");
// const multer = require("multer");
// const path = require("path");

// const uploadDir = "uploads/";

// fs.mkdirSync(uploadDir, { recursive: true });

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, uploadDir);
//     },
//     filename: (req, file, cb) => {
//         cb(null, Date.now() + "-" + file.originalname);
//     }
// });

// const fileFilter = (req, file, cb) => {
//     const allowedMimeTypes = [
//         "image/png",
//         "image/jpg",
//         "image/jpeg",

//     ];
//     const allowedExtensions = [".png", ".jpg", ".jpeg"];
//     const fileExtension = path.extname(file.originalname).toLowerCase();

//     if (
//         allowedMimeTypes.includes(file.mimetype) ||
//         allowedExtensions.includes(fileExtension)
//     ) {
//         cb(null, true);
//     } else {
//         cb(new Error("Only PNG, JPG, JPEG, files allowed"));
//     }
// };

// module.exports = multer({
//     storage,
//     fileFilter
// });


const fs = require("fs");
const multer = require("multer");
const path = require("path");

const uploadDir = "uploads/";

// 📁 Create folder if not exists
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// 📦 Storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName);
    }
});

// 🔒 File filter (ONLY PNG, JPG, JPEG)
const fileFilter = (req, file, cb) => {

    const allowedMimeTypes = [
        "image/png",
        "image/jpeg",
        "image/jpg"
    ];

    const allowedExtensions = [
        ".png",
        ".jpg",
        ".jpeg"
    ];

    const fileExtension = path.extname(file.originalname).toLowerCase();

    // ✅ BOTH must match (secure way)
    if (
        allowedMimeTypes.includes(file.mimetype) &&
        allowedExtensions.includes(fileExtension)
    ) {
        cb(null, true);
    } else {
        cb(new Error("Only PNG, JPG, JPEG files are allowed"));
    }
};

// 🚀 Export multer
module.exports = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024 // ✅ 2MB limit (optional but recommended)
    }
});