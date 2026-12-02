
require("dotenv").config();

const { Pool } = require("pg");

const db = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
    ssl: {
        rejectUnauthorized: false,
    },
});

// Mengecek koneksi database
db.connect()
    .then((client) => {
        console.log("Aiven PostgreSQL connected successfully!");
        client.release();
    })
    .catch((error) => {
        console.error("Database connection failed:", error.message);
    });

module.exports = db;
