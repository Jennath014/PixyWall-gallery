const express = require("express");
const router = express.Router();
const multer = require("multer");
const authenticate = require("../middleware/authMiddleware");

const {
  register,
  getProfile,
  updateProfile
} = require("../controllers/userController");

const UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads";


// ===============================
// Multer storage for profile pics
// ===============================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = file.originalname.substring(file.originalname.lastIndexOf("."));
    const filename = `profile_${Date.now()}${ext}`;
    cb(null, filename);
  }
});

function fileFilter(req, file, cb) {
  if (!file.mimetype.startsWith("image/")) {
    cb(new Error("Only image files allowed"), false);
  } else {
    cb(null, true);
  }
}

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter
});



// ===============================
//        ROUTES
// ===============================

// REGISTER USER (with optional profile pic)
router.post("/register", upload.single("profile_pic"), register);

// GET profile of logged-in user
router.get("/me", authenticate, getProfile);

// UPDATE profile (name, username, bio, dob, pic...)
router.put("/update", authenticate, upload.single("profile_pic"), updateProfile);

module.exports = router;
