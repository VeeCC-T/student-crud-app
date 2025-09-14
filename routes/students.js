const express = require('express');
const router = express.Router();
const db = require('../db');

// Create a new student
router.post('/', (req, res) => {
  const { name, age, grade } = req.body;
  const sql = 'INSERT INTO students (name, age, grade) VALUES (?, ?, ?)';
  db.query(sql, [name, age, grade], (err, result) => {
    if (err) throw err;
    res.send({ message: '✅ Student added!', studentId: result.insertId });
  });
});

// Get all students
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM students';
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.send(results);
  });
});

// Update a student
router.put('/:id', (req, res) => {
  const { name, age, grade } = req.body;
  const { id } = req.params;
  const sql = 'UPDATE students SET name = ?, age = ?, grade = ? WHERE id = ?';
  db.query(sql, [name, age, grade, id], (err) => {
    if (err) throw err;
    res.send({ message: '✅ Student updated!' });
  });
});

// Delete a student
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM students WHERE id = ?';
  db.query(sql, [id], (err) => {
    if (err) throw err;
    res.send({ message: '🗑️ Student deleted!' });
  });
});

module.exports = router;
