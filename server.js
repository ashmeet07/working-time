// server.js

// 1. Load environment variables first
require('dotenv').config(); 

const express = require('express');
const cors = require('cors'); // CORS middleware
const statsRoutes = require('./statsRoutes'); // Import routes

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ CORS configuration to allow only from https://ashmeet.techquanta.tech
const corsOptions = {
    origin: 'https://ashmeet.techquanta.tech', // your frontend domain
    methods: ['GET', 'POST'], // allowed methods
    credentials: true, // allow cookies/auth headers if needed
    optionsSuccessStatus: 200 // for legacy browser support
};

// Apply CORS middleware with custom options
app.use(cors(corsOptions));

// Parse incoming JSON
app.use(express.json());

// Base test route
app.get('/', (req, res) => {
    res.send('WakaTime Real-Time Fetching API is running!');
});

// Mount API routes
app.use('/api', statsRoutes);

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    const statusCode = err.message.includes('WakaTime') ? 401 : 500;
    res.status(statusCode).send({
        message: 'API Request Error',
        detail: err.message
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
