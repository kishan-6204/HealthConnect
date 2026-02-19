const express = require('express');
const auth = require('../middleware/auth');
const Review = require('../models/Review');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  const { hospitalId, rating, comment } = req.body;
  if (!hospitalId || !rating || !comment) {
    return res.status(400).json({ message: 'hospitalId, rating and comment are required' });
  }

  const review = await Review.create({
    userId: req.user.id,
    hospitalId,
    rating,
    comment
  });

  return res.status(201).json(review);
});

router.get('/', async (req, res) => {
  const { hospitalId } = req.query;
  const query = hospitalId ? { hospitalId } : {};

  const reviews = await Review.find(query)
    .populate('userId', 'name')
    .sort({ createdAt: -1 })
    .limit(200);

  return res.json(reviews);
});

module.exports = router;
