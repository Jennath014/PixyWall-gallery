const express = require("express");
const router = express.Router();
const multer = require("multer");
const authenticate = require("../middleware/authMiddleware");

const {
  listImages,
  uploadImage,
  downloadImage,
  saveImage,
  unsaveImage,
  getMyUploads,
  getSavedImages,   // ✅ FIXED
  deleteImage
} = require("../controllers/imageController");

const UPLOAD_DIR = "uploads";

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) =>
    cb(null, `${Date.now()}_${file.originalname}`)
});

const upload = multer({ storage });


// ==================== ROUTES =====================

// Fixed routes FIRST
router.get("/saved", authenticate, getSavedImages);
router.get("/my", authenticate, getMyUploads);
router.post("/upload", authenticate, upload.single("image"), uploadImage);

// Save / Unsave BEFORE ANY :id routes
router.post("/:id/save", authenticate, saveImage);
router.delete("/:id/unsave", authenticate, unsaveImage);

// Dynamic routes
router.get("/:id/download", downloadImage);
router.delete("/:id/delete", authenticate, deleteImage);

// All images
router.get("/", listImages);

module.exports = router;
