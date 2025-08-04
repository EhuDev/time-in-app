const mongoose = require('mongoose');

const timeLogSchema = new mongoose.Schema({
    employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
    timeIn: { type: Date, default: Date.now },
});

module.exports = mongoose.model('TimeLog', timeLogSchema);
