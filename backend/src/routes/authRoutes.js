const express = require('express');
const jwt = require('jsonwebtoken');
const redis = require('../config/redis');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');

const router = express.Router();

const OTP_EXPIRATION_MINUTES = parseInt(process.env.OTP_EXPIRATION_MINUTES) || 5;
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';

// Helper: Generate 6-digit OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// POST /auth/request-otp { phone }
router.post('/request-otp', 
  body('phone').isMobilePhone('any').withMessage('Invalid phone number'),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const { phone } = req.body;
      const otp = generateOTP();
      // Store OTP in Redis with expiration
      await redis.set(`otp:${phone}`, otp, 'EX', OTP_EXPIRATION_MINUTES * 60);
      // TODO: Integrate SMS provider to send OTP here
      console.log(`OTP for ${phone} is ${otp} (logged for dev)`);
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  });

// POST /auth/verify-otp { phone, otp }
router.post('/verify-otp',
  body('phone').isMobilePhone('any'),
  body('otp').isLength({ min: 6, max: 6 }),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const { phone, otp } = req.body;
      const storedOtp = await redis.get(`otp:${phone}`);
      if (!storedOtp || storedOtp !== otp) {
        return res.status(401).json({ error: 'Invalid or expired OTP' });
      }
      // OTP valid, delete it
      await redis.del(`otp:${phone}`);
      let user = await User.findUserByPhone(phone);
      if (!user) {
        // Auto-register user as patient with default language 'en'
        user = await User.createUser({ name: '', phone, role: 'patient', language: 'en' });
      }
      const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
      res.json({ token, user });
    } catch (err) {
      next(err);
    }
  });

module.exports = router;
