const express = require('express');
const router = express.Router();
const db = require('../db');

// 1️⃣ GET all books
router.get('/', (req, res) => {
  db.query('SELECT * FROM books', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});


router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM books WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results[0]);
  });
});


router.post('/', (req, res) => {
  const { names, author, published_date } = req.body;
  db.query(
    'INSERT INTO books (names, author, published_date) VALUES (?, ?, ?)',
    [names, author, published_date],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'Book added successfully', id: result.insertId });
    }
  );
});


router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { names, author, published_date } = req.body;
  db.query(
    'UPDATE books SET names=?, author=?, published_date=? WHERE id=?',
    [names, author, published_date, id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'Book updated successfully' });
    }
  );
});


router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM books WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: 'Book deleted successfully' });
  });
});

module.exports = router;
