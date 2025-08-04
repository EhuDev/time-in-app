const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
    employeeId: { type: String, unique: true, required: true },
    fullname: String,
    position: String,
    password: String, // hashed password
});

module.exports = mongoose.model("Employee", employeeSchema);

