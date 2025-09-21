const request = require('supertest');
const app = require('../app');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';

const token = jwt.sign({ userId: '00000000-0000-0000-0000-000000000000', role: 'patient' }, JWT_SECRET);

describe('Appointment API', () => {
  test('Get appointments unauthorized', async () => {
    const res = await request(app).get('/appointments');
    expect(res.statusCode).toBe(401);
  });

  test('Get appointments authorized', async () => {
    const res = await request(app).get('/appointments').set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
