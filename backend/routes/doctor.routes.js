const express = require('express');
const Doctor = require('../models/Doctor');

const router = express.Router();

router.get('/', async (req, res) => {
  const { hospitalId } = req.query;
  const query = hospitalId ? { hospitalId } : {};
  const doctors = await Doctor.find(query).limit(500);
  res.json(doctors);
});

module.exports = router;
