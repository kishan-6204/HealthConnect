const express = require('express');
const auth = require('../middleware/auth');
const Appointment = require('../models/Appointment');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  const { hospitalId, doctorId, appointmentAt } = req.body;
  if (!hospitalId || !doctorId || !appointmentAt) {
    return res.status(400).json({ message: 'hospitalId, doctorId and appointmentAt are required' });
  }

  const appointment = await Appointment.create({
    userId: req.user.id,
    hospitalId,
    doctorId,
    appointmentAt,
    status: 'scheduled'
  });

  return res.status(201).json(appointment);
});

router.get('/me', auth, async (req, res) => {
  const appointments = await Appointment.find({ userId: req.user.id })
    .populate('hospitalId', 'name')
    .populate('doctorId', 'name specialty')
    .sort({ appointmentAt: 1 });

  return res.json(appointments);
});

module.exports = router;
