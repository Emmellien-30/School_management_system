const mysql = require('mysql2/promise'); // ✅ IMPORTANT
require('dotenv').config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME, // ✅ FIX (you used DB_DATABASE before)
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = db;