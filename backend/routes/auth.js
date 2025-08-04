const express = require("express");
const bcrypt = require("bcryptjs");
const Employee = require("../models/Employee");
const jwt = require("jsonwebtoken");

const router = express.Router();

async function generateEmployeeId() {
    const count = await Employee.countDocuments();
    return `EMP${String(count + 1).padStart(3, "0")}`; // EMP001
}

// Login route
router.post('/login', async (req, res) => {
    const { employeeId, password } = req.body;

    try {
        const employee = await Employee.findOne({ employeeId });
        if (!employee) {
            return res.status(404).json({ message: 'Invalid employee ID' });
        }

        const isMatch = await bcrypt.compare(password, employee.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid password' });
        }

        const token = jwt.sign({ id: employee._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(200).json({
            token,
            employee: {
                id: employee._id,
                employeeId: employee.employeeId,
                fullname: employee.fullname, // keep same as model
                position: employee.position, // optional but helpful
            }
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Signup route
router.post("/signup", async (req, res) => {
    const { fullname, position, password } = req.body;

    if (!fullname || !position || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const employeeId = await generateEmployeeId();

        const newEmployee = new Employee({
            employeeId,
            fullname,
            position,
            password: hashedPassword,
        });

        await newEmployee.save();

        res.status(201).json({
            message: "Account created successfully",
            employeeId,
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

const auth = require("./middleware/auth");

router.get("/dashboard", auth, (req, res) => {
    res.json({ message: "Welcome to protected dashboard!" });
});


module.exports = router;
