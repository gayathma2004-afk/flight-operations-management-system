const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all flights
router.get('/', (req, res) => {
    db.query('SELECT * FROM flights', (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            flights: results
        });
    });
});

// POST - Add a new flight
router.post('/', (req, res) => {
    const {
        flight_number,
        airline,
        departure,
        destination,
        departure_time,
        arrival_time,
        status
    } = req.body;

    const sql = `
        INSERT INTO flights
        (flight_number, airline, departure, destination,
        departure_time, arrival_time, status)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        flight_number,
        airline,
        departure,
        destination,
        departure_time,
        arrival_time,
        status || 'Scheduled'
    ], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.status(201).json({
            success: true,
            message: 'Flight added successfully!',
            flight_id: result.insertId
        });
    });
});
// PUT - Update flight
// PUT - Update flight
router.put('/:id', (req, res) => {
    const flightId = req.params.id;

    const {
        flight_number,
        airline,
        departure,
        destination,
        departure_time,
        arrival_time,
        status
    } = req.body;

    const sql = `
        UPDATE flights
        SET flight_number = ?,
            airline = ?,
            departure = ?,
            destination = ?,
            departure_time = ?,
            arrival_time = ?,
            status = ?
        WHERE flight_id = ?
    `;

    db.query(sql, [
        flight_number,
        airline,
        departure,
        destination,
        departure_time,
        arrival_time,
        status,
        flightId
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
                message: 'Flight not found!'
            });
        }

        res.json({
            success: true,
            message: 'Flight updated successfully!'
        });
    });
});
// GET flight by ID
router.get('/:id', (req, res) => {
    const flightId = req.params.id;

    db.query(
        'SELECT * FROM flights WHERE flight_id = ?',
        [flightId],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Flight not found!'
                });
            }

            res.json({
                success: true,
                flight: results[0]
            });
        }
    );
});
// DELETE - Delete flight
router.delete('/:id', (req, res) => {
    const flightId = req.params.id;

    db.query(
        'DELETE FROM flights WHERE flight_id = ?',
        [flightId],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Flight not found!'
                });
            }

            res.json({
                success: true,
                message: 'Flight deleted successfully!'
            });
        }
    );
});
module.exports = router;