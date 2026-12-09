const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all bookings
router.get('/', (req, res) => {
    const sql = `
        SELECT 
            bookings.*,
            passengers.first_name,
            passengers.last_name,
            flights.flight_number,
            flights.airline
        FROM bookings
        JOIN passengers 
            ON bookings.passenger_id = passengers.passenger_id
        JOIN flights 
            ON bookings.flight_id = flights.flight_id
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            bookings: results
        });
    });
});
// POST - Create a new booking
router.post('/', (req, res) => {
    const {
        passenger_id,
        flight_id,
        seat_number,
        booking_status
    } = req.body;

    const sql = `
        INSERT INTO bookings
        (passenger_id, flight_id, seat_number, booking_status)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [
        passenger_id,
        flight_id,
        seat_number,
        booking_status || 'Confirmed'
    ], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.status(201).json({
            success: true,
            message: 'Booking created successfully!',
            booking_id: result.insertId
        });
    });
});
// GET booking by ID
router.get('/:id', (req, res) => {
    const sql = `
        SELECT 
            bookings.*,
            passengers.first_name,
            passengers.last_name,
            flights.flight_number,
            flights.airline
        FROM bookings
        JOIN passengers 
            ON bookings.passenger_id = passengers.passenger_id
        JOIN flights 
            ON bookings.flight_id = flights.flight_id
        WHERE bookings.booking_id = ?
    `;

    db.query(sql, [req.params.id], (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found!'
            });
        }

        res.json({
            success: true,
            booking: results[0]
        });
    });
});
// PUT - Update booking
router.put('/:id', (req, res) => {
    const {
        seat_number,
        booking_status
    } = req.body;

    const sql = `
        UPDATE bookings
        SET seat_number = ?, booking_status = ?
        WHERE booking_id = ?
    `;

    db.query(sql, [
        seat_number,
        booking_status,
        req.params.id
    ], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found!'
            });
        }

        res.json({
            success: true,
            message: 'Booking updated successfully!'
        });
    });
});
// DELETE - Delete booking
router.delete('/:id', (req, res) => {
    const sql = 'DELETE FROM bookings WHERE booking_id = ?';

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found!'
            });
        }

        res.json({
            success: true,
            message: 'Booking deleted successfully!'
        });
    });
});
module.exports = router;