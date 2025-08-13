const express = require('express');
const jwt = require('jsonwebtoken');
const Game = require('../models/Game');
const Hint = require('../models/Hint');

const router = express.Router();

const auth = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(403).json({ msg: 'Access denied' });

  try {
    const verified = jwt.verify(token, 'secret');
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ msg: 'Token is not valid' });
  }
};

router.get('/map', auth, async (req, res) => {
  // Logic to handle map request
  res.json({ msg: 'Map data' });
});

router.post('/solve-puzzle', auth, async (req, res) => {
  const { puzzleId, answer } = req.body;
  // Logic to handle puzzle solving
  res.json({ msg: 'Puzzle solved' });
});

router.get('/hints', auth, async (req, res) => {
  const hints = await Hint.find();
  res.json(hints);
});

module.exports = router;