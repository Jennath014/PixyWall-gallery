const express = require("express");
const cors = require("cors");
const fs = require("fs");
require("dotenv").config();

if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/images", require("./routes/imageRoutes"));
app.use("/api/users", require("./routes/userRoutes"));


app.get("/api/test", (req, res) => res.json({ ok: true }));

app.listen(process.env.PORT, () =>
  console.log("Server running on port", process.env.PORT)
);
