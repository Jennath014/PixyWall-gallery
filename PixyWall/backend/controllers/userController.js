const pool = require("../db");
const bcrypt = require("bcryptjs");

/* ----------------------------------------
   Helper: Format DOB correctly (dd-mm-yyyy → yyyy-mm-dd)
---------------------------------------- */
function formatDOB(d) {
  if (!d) return null;

  // Already correct format
  if (d.includes("-") && d.split("-")[0].length === 4) {
    return d;
  }

  // Convert dd-mm-yyyy → yyyy-mm-dd
  const [day, month, year] = d.split("-");
  return `${year}-${month}-${day}`;
}

/* ======================================
   REGISTER USER
====================================== */
exports.register = async (req, res) => {
  try {
    const { name, username, email, password, bio, dob } = req.body;

    const dobFormatted = formatDOB(dob);

    const hash = await bcrypt.hash(password, 10);
    const profilePic = req.file ? req.file.filename : null;

    await pool.query(
      `INSERT INTO users (name, username, email, password, bio, dob, profile_pic)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, username, email, hash, bio, dobFormatted, profilePic]
    );

    res.json({ message: "Registration successful" });
  } catch (err) {
    console.error("Register error →", err);
    res.status(500).json({ message: "Registration failed" });
  }
};


/* ======================================
   GET PROFILE DETAILS
====================================== */
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await pool.query(
      `SELECT id, name, username, email, bio, dob, profile_pic, created_at
       FROM users WHERE id = ?`,
      [userId]
    );

    if (!rows.length)
      return res.status(404).json({ message: "User not found" });

    const user = rows[0];

    // Format DOB to yyyy-mm-dd
    if (user.dob) {
      user.dob = user.dob.toISOString().split("T")[0];
    }

    // Build full profile picture URL
    user.profile_pic_url = user.profile_pic
      ? `${req.protocol}://${req.get("host")}/uploads/${user.profile_pic}`
      : null;

    res.json({ user });

  } catch (err) {
    console.error("GetProfile error →", err);
    res.status(500).json({ message: "Server error" });
  }
};


/* ======================================
   UPDATE PROFILE
====================================== */
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, username, bio, dob } = req.body;

    const dobFormatted = dob ? formatDOB(dob) : null;
    let newPic = req.file ? req.file.filename : null;

    const fields = [];
    const values = [];

    if (name) { fields.push("name = ?"); values.push(name); }
    if (username) { fields.push("username = ?"); values.push(username); }
    if (bio) { fields.push("bio = ?"); values.push(bio); }
    if (dobFormatted) { fields.push("dob = ?"); values.push(dobFormatted); }
    if (newPic) { fields.push("profile_pic = ?"); values.push(newPic); }

    if (fields.length === 0)
      return res.status(400).json({ message: "Nothing to update" });

    values.push(userId);

    const sql = `UPDATE users SET ${fields.join(", ")} WHERE id = ?`;
    await pool.query(sql, values);

    // Return updated user
    const [rows] = await pool.query(
      `SELECT id, name, username, email, bio, dob, profile_pic, created_at
       FROM users WHERE id = ?`,
      [userId]
    );

    const updatedUser = rows[0];

    // Fix DOB display
    if (updatedUser.dob) {
      updatedUser.dob = updatedUser.dob.toISOString().split("T")[0];
    }

    updatedUser.profile_pic_url = updatedUser.profile_pic
      ? `${req.protocol}://${req.get("host")}/uploads/${updatedUser.profile_pic}`
      : null;

    res.json({ message: "Profile updated", user: updatedUser });

  } catch (err) {
    console.error("UpdateProfile error →", err);
    res.status(500).json({ message: "Server error" });
  }
};
