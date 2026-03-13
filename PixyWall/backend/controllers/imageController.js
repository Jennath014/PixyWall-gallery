const pool = require("../db");
const path = require("path");
const fs = require("fs");


// ===============================
// LIST ALL IMAGES
// ===============================
exports.listImages = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, user_id, filename, original_name, title, downloads, created_at FROM images ORDER BY created_at DESC"
    );

    const base = `${req.protocol}://${req.get("host")}/uploads/`;

    const formatted = rows.map((img) => ({
      ...img,
      url: base + img.filename,
    }));

    res.json(formatted);

  } catch (err) {
    console.error("SQL ERROR IN listImages:", err.message);
    res.status(500).json({ message: err.message });
  }
};


// ===============================
// UPLOAD IMAGE
// ===============================
exports.uploadImage = async (req, res) => {
  try {
    const userId = req.user.id;
    const filename = req.file.filename;
    const originalName = req.file.originalname;
    const title = req.body.title || "";

    await pool.query(
      "INSERT INTO images (user_id, filename, original_name, title) VALUES (?, ?, ?, ?)",
      [userId, filename, originalName, title]
    );

    res.json({ message: "Image uploaded successfully" });

  } catch (err) {
    console.error("uploadImage error:", err);
    res.status(500).json({ message: "Upload failed" });
  }
};


// ===============================
// DOWNLOAD IMAGE
// ===============================
exports.downloadImage = async (req, res) => {
  try {
    const id = req.params.id;

    const [rows] = await pool.query(
      "SELECT filename, original_name FROM images WHERE id = ?",
      [id]
    );

    if (!rows.length)
      return res.status(404).json({ message: "Image not found" });

    const file = rows[0];
    const filePath = path.join(__dirname, "..", "uploads", file.filename);

    await pool.query(
      "UPDATE images SET downloads = downloads + 1 WHERE id = ?",
      [id]
    );

    res.download(filePath, file.original_name);

  } catch (err) {
    console.error("downloadImage error:", err);
    res.status(500).json({ message: "Download failed" });
  }
};


// ===============================
// SAVE IMAGE
// ===============================
exports.saveImage = async (req, res) => {
  try {
    const userId = req.user.id;
    const imageId = req.params.id;

    await pool.query(
      "INSERT IGNORE INTO saved_images (user_id, image_id) VALUES (?, ?)",
      [userId, imageId]
    );

    res.json({ message: "Saved" });

  } catch (err) {
    console.error("saveImage error:", err);
    res.status(500).json({ message: "Save failed" });
  }
};


// ===============================
// GET SAVED IMAGES
// ===============================
exports.getSavedImages = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await pool.query(
      `SELECT images.* FROM saved_images
       JOIN images ON saved_images.image_id = images.id
       WHERE saved_images.user_id = ?`,
      [userId]
    );

    const base = `${req.protocol}://${req.get("host")}/uploads/`;

    const formatted = rows.map((img) => ({
      ...img,
      url: base + img.filename,
    }));

    res.json(formatted);

  } catch (err) {
    console.error("getSavedImages error:", err);
    res.status(500).json({ message: "Could not fetch saved images" });
  }
};


// ===============================
// UNSAVE IMAGE
// ===============================
exports.unsaveImage = async (req, res) => {
  try {
    const userId = req.user.id;
    const imageId = req.params.id;

    await pool.query(
      "DELETE FROM saved_images WHERE user_id = ? AND image_id = ?",
      [userId, imageId]
    );

    res.json({ message: "Unsaved successfully" });

  } catch (err) {
    console.error("unsave error:", err);
    res.status(500).json({ message: "Unsave failed" });
  }
};


// ===============================
// GET MY UPLOADS
// ===============================
exports.getMyUploads = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await pool.query(
      "SELECT * FROM images WHERE user_id = ? ORDER BY created_at DESC",
      [userId]
    );

    const base = `${req.protocol}://${req.get("host")}/uploads/`;

    const formatted = rows.map((img) => ({
      ...img,
      url: base + img.filename,
    }));

    res.json(formatted);

  } catch (err) {
    console.error("getMyUploads error:", err);
    res.status(500).json({ message: "Could not load user images" });
  }
};


// ===============================
// DELETE IMAGE (IMPORTANT FIX)
// ===============================
exports.deleteImage = async (req, res) => {
  try {
    const imageId = req.params.id;
    const userId = req.user.id;

    // Check ownership
    const [rows] = await pool.query(
      "SELECT filename FROM images WHERE id = ? AND user_id = ?",
      [imageId, userId]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "Image not found or unauthorized" });
    }

    const filename = rows[0].filename;

    // Delete DB record
    await pool.query("DELETE FROM images WHERE id = ?", [imageId]);

    // Remove file from uploads folder
    const filePath = path.join(__dirname, "..", "uploads", filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    res.json({ message: "Image deleted successfully" });

  } catch (err) {
    console.error("deleteImage error:", err);
    res.status(500).json({ message: "Delete failed" });
  }
};
