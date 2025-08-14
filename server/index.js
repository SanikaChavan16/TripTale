const express = require("express");
const cors = require("cors");
const db = require("./db");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ============================
// POST: Register User
// ============================
// POST register
app.post("/api/register", async (req, res) => {
  const { name, email, username, password, gender, dob, country } = req.body;
  try {
    await db.query(
      "INSERT INTO users (name, email, username, password, gender, dob, country) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, email, username, password, gender, dob, country]
    );
    res.status(201).json({ success: true });
  } catch (error) {
    console.error("Error during registration:", error);
    res.status(500).json({ error: "Registration failed" });
  }
});


// ============================
// POST: Login User
// ============================
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await db.query(
      "SELECT * FROM users WHERE username = ? AND password = ?",
      [username, password]
    );

    if (rows.length > 0) {
      res.status(200).json({ success: true, user: rows[0] });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Login failed" });
  }
});

// ============================
// POST: Add Announcement
// ============================
app.post("/api/announcements", async (req, res) => {
  const { title, message } = req.body;
  try {
    await db.query("INSERT INTO announcements (title, message) VALUES (?, ?)", [title, message]);
    res.status(201).json({ success: true });
  } catch (error) {
    console.error("Error adding announcement:", error);
    res.status(500).json({ error: "Failed to add announcement" });
  }
});

// ============================
// GET: All Announcements
// ============================
app.get("/api/announcements", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM announcements ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    console.error("Error fetching announcements:", error);
    res.status(500).json({ error: "Failed to fetch announcements" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
