const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const TimeLog = require('../models/TimeLog');

// Register
router.post('/register', async (req, res) => {
    try {
        const { employeeId, name, password } = req.body;
        const employee = await Employee.create({ employeeId, name, password });
        res.json(employee);
    } catch (err) {
        res.status(400).json({ message: 'Registration failed', error: err.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { employeeId, password } = req.body;
    const employee = await Employee.findOne({ employeeId });

    if (!employee || employee.password !== password) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json(employee); // contains _id
});

// Time-in
router.post('/timein', async (req, res) => {
    const { employeeId } = req.body;

    if (!employeeId) {
        return res.status(400).json({ message: 'Employee ID is required' });
    }

    try {
        const log = await TimeLog.create({ employeeId });
        res.json(log);
    } catch (err) {
        res.status(500).json({ message: 'Time-in failed', error: err.message });
    }
});

module.exports = router;
