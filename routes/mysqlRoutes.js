const express = require('express');
const mysqlConnection = require('../config/mysql');
const router = express.Router();

router.post('/users', (req, res) => {
  const { name, email } = req.body;
  mysqlConnection.query(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [name, email],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, name, email });
    }
  );
});

router.get('/users', (req, res) => {
  mysqlConnection.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

module.exports = router; 
