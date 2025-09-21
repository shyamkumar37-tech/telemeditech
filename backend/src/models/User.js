const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');

async function createUser({ name, phone, role, language }) {
  const id = uuidv4();
  const createdAt = new Date();
  const query = `
    INSERT INTO users (id, name, phone, role, language, created_at)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING id, name, phone, role, language, created_at
  `;
  const values = [id, name, phone, role, language, createdAt];
  const { rows } = await db.query(query, values);
  return rows[0];
}

async function findUserByPhone(phone) {
  const { rows } = await db.query('SELECT * FROM users WHERE phone = $1', [phone]);
  return rows[0];
}

async function findUserById(id) {
  const { rows } = await db.query('SELECT id, name, phone, role, language, created_at FROM users WHERE id = $1', [id]);
  return rows[0];
}

module.exports = {
  createUser,
  findUserByPhone,
  findUserById,
};
