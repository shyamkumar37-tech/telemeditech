require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const authRoutes = require('./routes/authRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const { authenticateJWT } = require('./middleware/authMiddleware');

const app = express();

const allowedOrigins = [process.env.FRONTEND_URL || 'http://localhost:3000'];

app.use(express.json());
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));
app.use(helmet());

// Public routes
app.use('/auth', authRoutes);

// Protected routes
app.use('/appointments', authenticateJWT, appointmentRoutes);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

module.exports = app;
