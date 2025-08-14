// server/routes/auth.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// Register Route
router.post('/register', (req, res) => {
  const { name, email, username, password, gender, dob, country } = req.body;
  const query = 'INSERT INTO users (name, email, username, password, gender, dob, country) VALUES (?, ?, ?, ?, ?, ?, ?)';
  db.query(query, [name, email, username, password, gender, dob, country], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false, message: 'Registration failed' });
    }
    res.json({ success: true, message: 'User registered successfully' });
  });
});

// Login Route
// Login Route
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.query('SELECT * FROM users WHERE username = ?', [username], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Server error' });

    if (results.length === 0 || results[0].password !== password) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const user = results[0];
    res.json({ success: true, user }); // ✅ Send back user info
  });
});



module.exports = router;
