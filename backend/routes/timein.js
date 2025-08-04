const express = require('express')
const router = express.Router()
const TimeLog = require('../models/TimeLog')

router.post('/', async (req, res) => {
    const { employeeId, latitude, longitude } = req.body

    try {
        const log = new TimeLog({ employeeId, latitude, longitude })
        await log.save()
        res.status(201).json({ message: 'Time-in recorded!' })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Error saving time-in.' })
    }
})

module.exports = router
