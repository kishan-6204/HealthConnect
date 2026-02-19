const express = require('express');
const Hospital = require('../models/Hospital');

const router = express.Router();

router.get('/', async (_req, res) => {
  const hospitals = await Hospital.find().limit(200);
  res.json(hospitals);
});

router.get('/nearby', async (req, res) => {
  const { lng, lat } = req.query;
  if (!lng || !lat) {
    return res.status(400).json({ message: 'lng and lat are required' });
  }

  const hospitals = await Hospital.find({
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [parseFloat(lng), parseFloat(lat)]
        },
        $maxDistance: 10000
      }
    }
  }).limit(50);

  return res.json(hospitals);
});

router.get('/:id', async (req, res) => {
  const hospital = await Hospital.findById(req.params.id);
  if (!hospital) {
    return res.status(404).json({ message: 'Hospital not found' });
  }
  return res.json(hospital);
});

module.exports = router;
