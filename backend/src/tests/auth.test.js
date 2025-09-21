const request = require('supertest');
const app = require('../app');
const redis = require('../config/redis');

describe('Auth API', () => {
  const testPhone = '+911234567890';

  afterAll(async () => {
    await redis.quit();
  });

  test('Request OTP endpoint', async () => {
    const res = await request(app).post('/auth/request-otp').send({ phone: testPhone });
    expect(res.statusCode).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  test('Verify OTP endpoint with invalid OTP', async () => {
    const res = await request(app).post('/auth/verify-otp').send({ phone: testPhone, otp: '000000' });
    expect(res.statusCode).toBe(401);
    expect(res.body.error).toBeDefined();
  });

  // For real testing, should fetch OTP from redis or mock it; here we skip due to complexity
});
