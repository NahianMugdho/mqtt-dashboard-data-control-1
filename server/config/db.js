const mysql = require("mysql2/promise"); // Use promise version
const dotenv = require('dotenv');
dotenv.config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test connection
db.getConnection()
  .then(connection => {
    console.log("Database connected!");
    connection.release();
  })
  .catch(err => {
    console.log("Database connection failed:", err.message);
  });

module.exports = db;