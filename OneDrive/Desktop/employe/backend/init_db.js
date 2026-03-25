const mysql = require("mysql2/promise");
require("dotenv").config();

async function initDB() {
    try {
        // Connect without database name first
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
        });

        console.log("Connected to MySQL server.");

        // Create Database
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
        console.log(`Database '${process.env.DB_NAME}' created or already exists.`);

        // Use Database
        await connection.query(`USE \`${process.env.DB_NAME}\`;`);

        // Create Table
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS leaves (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                type VARCHAR(100) NOT NULL,
                start_date DATE NOT NULL,
                end_date DATE NOT NULL,
                reason TEXT,
                status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending'
            );
        `;
        await connection.query(createTableQuery);
        console.log("Table 'leaves' created or already exists.");

        await connection.end();
        console.log("Database initialization complete.");
    } catch (error) {
        console.error("Error initializing database:", error);
    }
}

initDB();