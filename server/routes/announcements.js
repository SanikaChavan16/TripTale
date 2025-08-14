const express = require('express');
const router = express.Router();
const db = require('../db');

// POST - Create a new announcement
router.post('/create', (req, res) => {
  const { title, message } = req.body;
  const query = 'INSERT INTO announcements (title, message) VALUES (?, ?)';
  db.query(query, [title, message], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ success: true, id: result.insertId });
  });
});

// GET - Fetch all announcements
router.get('/', (req, res) => {
  db.query('SELECT * FROM announcements ORDER BY created_at DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

module.exports = router;
