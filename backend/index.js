const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB connected'))
    .catch((err) => console.log('❌ Mongo error:', err));

// Define a simple route
app.get('/', (req, res) => {
    res.send('Welcome to the Time In App API');
});

// Import time-in route
const timeInRoutes = require('./routes/timein');
app.use('/api/timein', timeInRoutes);

// Import employee route
// const employeeRoutes = require('./routes/employee');
// app.use('/api', employeeRoutes);

// Import authRoutes route
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});


