const pool = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  const [user] = await pool.query("SELECT id FROM users WHERE email=?", [email]);
  if (user.length) return res.status(400).json({ message: "Email exists" });

  const hashed = await bcrypt.hash(password, 10);

  const [result] = await pool.query(
    "INSERT INTO users (name, email, password) VALUES (?,?,?)",
    [name, email, hashed]
  );

  const token = jwt.sign({ id: result.insertId, email }, process.env.JWT_SECRET);

  res.json({ token, user: { id: result.insertId, name, email } });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await pool.query("SELECT * FROM users WHERE email=?", [email]);
  if (!rows.length) return res.status(400).json({ message: "Invalid credentials" });

  const valid = await bcrypt.compare(password, rows[0].password);
  if (!valid) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: rows[0].id, email }, process.env.JWT_SECRET);

  res.json({ token, user: rows[0] });
};
