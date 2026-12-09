const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all passengers
router.get('/', (req, res) => {
    db.query('SELECT * FROM passengers', (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            passengers: results
        });
    });
});
// POST - Add a new passenger
router.post('/', (req, res) => {
    const {
        first_name,
        last_name,
        email,
        passport_number,
        phone
    } = req.body;

    const sql = `
        INSERT INTO passengers
        (first_name, last_name, email, passport_number, phone)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        first_name,
        last_name,
        email,
        passport_number,
        phone
    ], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.status(201).json({
            success: true,
            message: 'Passenger added successfully!',
            passenger_id: result.insertId
        });
    });
});
// GET passenger by ID
router.get('/:id', (req, res) => {
    const passengerId = req.params.id;

    db.query(
        'SELECT * FROM passengers WHERE passenger_id = ?',
        [passengerId],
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
                    message: 'Passenger not found!'
                });
            }

            res.json({
                success: true,
                passenger: results[0]
            });
        }
    );
});
// PUT - Update passenger
router.put('/:id', (req, res) => {
    const passengerId = req.params.id;

    const {
        first_name,
        last_name,
        email,
        passport_number,
        phone
    } = req.body;

    const sql = `
        UPDATE passengers
        SET first_name = ?,
            last_name = ?,
            email = ?,
            passport_number = ?,
            phone = ?
        WHERE passenger_id = ?
    `;

    db.query(sql, [
        first_name,
        last_name,
        email,
        passport_number,
        phone,
        passengerId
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
                message: 'Passenger not found!'
            });
        }

        res.json({
            success: true,
            message: 'Passenger updated successfully!'
        });
    });
});
// DELETE - Delete passenger
router.delete('/:id', (req, res) => {
    const passengerId = req.params.id;

    db.query(
        'DELETE FROM passengers WHERE passenger_id = ?',
        [passengerId],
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
                    message: 'Passenger not found!'
                });
            }

            res.json({
                success: true,
                message: 'Passenger deleted successfully!'
            });
        }
    );
});
module.exports = router;