const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const authRoutes = require('./routes/authRoutes');
const promptRoutes = require('./routes/promptRoutes');

// Connect to MongoDB
connectDB();

const app = express();

// ---------- Global Middleware ----------

// CORS
app.use(
    cors({
        origin: process.env.NODE_ENV === 'production'
            ? process.env.FRONTEND_URL
            : ['http://localhost:5173', 'http://localhost:3000'],
        credentials: true,
    })
);

// Body parser
app.use(express.json({ limit: '10kb' }));

// Rate limiting
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
    message: { success: false, message: 'Too many requests, please try again later' },
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api/', apiLimiter);

// Stricter limiter for auth routes
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: { success: false, message: 'Too many auth attempts, please try again later' },
});
app.use('/api/auth', authLimiter);

// ---------- Routes ----------

app.get('/api/health', (_req, res) =>
    res.json({ success: true, message: 'PromptForge API is running 🚀' })
);

app.use('/api/auth', authRoutes);
app.use('/api/prompts', promptRoutes);

// 404 handler
app.use((_req, res) =>
    res.status(404).json({ success: false, message: 'Route not found' })
);

// Error handler
app.use(errorHandler);

// ---------- Start Server ----------

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 PromptForge API running on port ${PORT}`);
});
