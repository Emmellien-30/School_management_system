const express = require('express');
require('dotenv').config();
const cors = require('cors');

const app = express();

app.use(express.json()); 
app.use(cors());

// import router
const studentRoutes = require('./routes/index');
const authRoutes = require('./routes/authRoutes');

// use router
app.use('/api', studentRoutes);
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});