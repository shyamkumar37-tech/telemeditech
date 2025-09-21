const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');

async function createAppointment({ patient_id, doctor_id, status = 'scheduled', scheduled_at }) {
  const id = uuidv4();
  const created_at = new Date();
  const query = `
    INSERT INTO appointments (id, patient_id, doctor_id, status, scheduled_at, created_at)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `;
  const values = [id, patient_id, doctor_id, status, scheduled_at, created_at];
  const { rows } = await db.query(query, values);
  return rows[0];
}

async function updateAppointmentStatus(id, status) {
  const query = `
    UPDATE appointments SET status = $1 WHERE id = $2 RETURNING *
  `;
  const { rows } = await db.query(query, [status, id]);
  return rows[0];
}

async function getAppointmentsByRole(role, userId) {
  let query = '';
  let values = [];
  if (role === 'patient') {
    query = 'SELECT * FROM appointments WHERE patient_id = $1 ORDER BY scheduled_at DESC';
    values = [userId];
  } else if (role === 'doctor') {
    query = 'SELECT * FROM appointments WHERE doctor_id = $1 ORDER BY scheduled_at DESC';
    values = [userId];
  } else {
    query = 'SELECT * FROM appointments ORDER BY scheduled_at DESC';
  }
  const { rows } = await db.query(query, values);
  return rows;
}

async function deleteAppointment(id) {
  const query = 'DELETE FROM appointments WHERE id = $1 RETURNING *';
  const { rows } = await db.query(query, [id]);
  return rows[0];
}

module.exports = {
  createAppointment,
  updateAppointmentStatus,
  getAppointmentsByRole,
  deleteAppointment,
};
