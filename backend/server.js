const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve static files from frontend directory
app.use(express.static(path.join(__dirname, "../frontend")));

// MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

db.connect((err) => {
    if (err) {
        console.error("Error connecting to MySQL:", err);
        return;
    }
    console.log("Connected to MySQL Database.");
});

// Root route - serve index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// REST APIs

// 1. GET /leaves - Fetch all leaves
app.get("/leaves", (req, res) => {
    const sql = "SELECT * FROM leaves ORDER BY id DESC";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// 2. POST /leaves - Add a new leave application
app.post("/leaves", (req, res) => {
    const { name, type, start_date, end_date, reason } = req.body;
    const sql = "INSERT INTO leaves (name, type, start_date, end_date, reason) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [name, type, start_date, end_date, reason], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Leave applied successfully!", id: result.insertId });
    });
});

// 3. PUT /leaves/:id - Update leave status (Approve/Reject)
app.put("/leaves/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const sql = "UPDATE leaves SET status = ? WHERE id = ?";
    db.query(sql, [status, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Leave not found" });
        res.json({ message: `Leave status updated to ${status}` });
    });
});

// 4. DELETE /leaves/:id - Delete a leave application
app.delete("/leaves/:id", (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM leaves WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Leave not found" });
        res.json({ message: "Leave application deleted" });
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});