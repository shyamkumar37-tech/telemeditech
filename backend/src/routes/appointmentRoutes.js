const express = require('express');
const { body, validationResult } = require('express-validator');
const Appointment = require('../models/Appointment');

const router = express.Router();

// GET /appointments?role=...
router.get('/', async (req, res, next) => {
  try {
    const role = req.query.role || req.user.role;
    const userId = req.user.userId;
    const appointments = await Appointment.getAppointmentsByRole(role, userId);
    res.json(appointments);
  } catch (err) {
    next(err);
  }
});

// POST /appointments
router.post('/',
  body('patient_id').isUUID(),
  body('doctor_id').isUUID(),
  body('scheduled_at').isISO8601(),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const { patient_id, doctor_id, scheduled_at } = req.body;
      const appointment = await Appointment.createAppointment({ patient_id, doctor_id, scheduled_at });
      res.status(201).json(appointment);
    } catch (err) {
      next(err);
    }
  });

// PUT /appointments/:id
router.put('/:id',
  body('status').isIn(['scheduled', 'completed', 'cancelled']),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const { id } = req.params;
      const { status } = req.body;
      const updated = await Appointment.updateAppointmentStatus(id, status);
      if (!updated) {
        return res.status(404).json({ error: 'Appointment not found' });
      }
      res.json(updated);
    } catch (err) {
      next(err);
    }
  });

// DELETE /appointments/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleteResult = await Appointment.deleteAppointment(id);
    if (!deleteResult) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
