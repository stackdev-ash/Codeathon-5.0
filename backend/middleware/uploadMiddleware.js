const multer = require("multer");
// const path = require("path");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "FoodBridge",
    allowed_formats: ["jpg", "jpeg", "png"],
  },
});

const upload = multer({
  storage,
});

module.exports = upload;


// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },

//   filename: (req, file, cb) => {
//     cb(
//       null,
//       Date.now() + path.extname(file.originalname)
//     );
//   },
// });

// // File Filter
// const fileFilter = (req, file, cb) => {
//   const allowedTypes = /jpg|jpeg|png/;

//   const isValid =
//     allowedTypes.test(path.extname(file.originalname).toLowerCase()) &&
//     allowedTypes.test(file.mimetype);

//   if (isValid) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only JPG, JPEG and PNG files are allowed."));
//   }
// };

// const upload = multer({
//   storage,
//   fileFilter,
// });

// module.exports = upload;