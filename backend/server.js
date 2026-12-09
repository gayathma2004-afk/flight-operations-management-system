const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./db');
const flightsRoutes = require('./routes/flights');
const passengersRoutes = require('./routes/passengers');
const usersRoutes = require('./routes/users');
const bookingsRoutes = require('./routes/bookings');
const app = express();app.use(express.json());
app.use(express.json());
app.use('/api/flights', flightsRoutes);
app.use('/api/passengers', passengersRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Home route
app.get('/', (req, res) => {
    res.json({
        message: 'Flight Operations Management System API is running!'
    });
});

// Test database connection
app.get('/api/test-db', (req, res) => {
    db.query('SHOW TABLES', (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            message: 'Database connected successfully!',
            tables: results
        });
    });
});

// Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});