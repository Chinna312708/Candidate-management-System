const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ---------------- Database Setup ----------------
const dbFile = path.resolve(__dirname, "database.sqlite3");
const db = new sqlite3.Database(dbFile, (err) => {
  if (err) console.error("Error opening database:", err.message);
  else console.log("Connected to SQLite database");
});

db.run(`
  CREATE TABLE IF NOT EXISTS candidates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone_number TEXT,
    current_status TEXT,
    resume_link TEXT
  )
`);

// ---------------- Swagger Setup ----------------
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Candidate Management API",
      version: "1.0.0",
      description: "API for managing candidates",
    },
    servers: [{ url: `http://localhost:${PORT}`, description: "Local server" }],
  },
  apis: [path.join(__dirname, "server.js")],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * components:
 *   schemas:
 *     Candidate:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         phone_number:
 *           type: string
 *         current_status:
 *           type: string
 *         resume_link:
 *           type: string
 */

// ---------------- API Routes ----------------

/**
 * @swagger
 * /api/candidates:
 *   get:
 *     summary: Get all candidates
 *     responses:
 *       200:
 *         description: List of candidates
 */
app.get("/api/candidates", (req, res) => {
  db.all("SELECT * FROM candidates ORDER BY id DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ message: "Error fetching candidates" });
    res.json(rows);
  });
});

/**
 * @swagger
 * /api/candidates/{id}:
 *   get:
 *     summary: Get candidate by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Candidate found
 *       404:
 *         description: Candidate not found
 */
app.get("/api/candidates/:id", (req, res) => {
  const id = req.params.id;
  db.get("SELECT * FROM candidates WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(500).json({ message: "Error fetching candidate" });
    if (!row) return res.status(404).json({ message: "Candidate not found" });
    res.json(row);
  });
});

/**
 * @swagger
 * /api/candidates:
 *   post:
 *     summary: Create a new candidate
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Candidate'
 *     responses:
 *       201:
 *         description: Candidate created successfully
 *       400:
 *         description: Candidate not created (missing fields)
 *       500:
 *         description: Server error
 */
app.post("/api/candidates", (req, res) => {
  const { name, email, phone_number, current_status, resume_link } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Candidate not created: name and email are required" });
  }
  const sql = `INSERT INTO candidates (name, email, phone_number, current_status, resume_link)
               VALUES (?, ?, ?, ?, ?)`;
  db.run(sql, [name, email, phone_number || "", current_status || "", resume_link || ""], function (err) {
    if (err) return res.status(500).json({ message: "Candidate not created", error: err.message });
    db.get("SELECT * FROM candidates WHERE id = ?", [this.lastID], (err2, row) => {
      if (err2) return res.status(500).json({ message: "Error fetching candidate" });
      res.status(201).json({ message: "Candidate created successfully", data: row });
    });
  });
});

/**
 * @swagger
 * /api/candidates/{id}:
 *   put:
 *     summary: Update candidate by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Candidate'
 *     responses:
 *       200:
 *         description: Candidate updated successfully
 *       404:
 *         description: Candidate not found
 *       500:
 *         description: Server error
 */
app.put("/api/candidates/:id", (req, res) => {
  const { name, email, phone_number, current_status, resume_link } = req.body;
  const sql = `UPDATE candidates SET name=?, email=?, phone_number=?, current_status=?, resume_link=? WHERE id=?`;
  db.run(sql, [name || "", email || "", phone_number || "", current_status || "", resume_link || "", req.params.id], function (err) {
    if (err) return res.status(500).json({ message: "Error updating candidate", error: err.message });
    if (this.changes === 0) return res.status(404).json({ message: "Candidate not found" });
    db.get("SELECT * FROM candidates WHERE id = ?", [req.params.id], (err2, row) => {
      if (err2) return res.status(500).json({ message: "Error fetching updated candidate" });
      res.json({ message: "Candidate updated successfully", data: row });
    });
  });
});

/**
 * @swagger
 * /api/candidates/{id}:
 *   delete:
 *     summary: Delete candidate by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Candidate deleted successfully
 *       404:
 *         description: Candidate not found
 *       500:
 *         description: Server error
 */
app.delete("/api/candidates/:id", (req, res) => {
  db.run("DELETE FROM candidates WHERE id = ?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ message: "Error deleting candidate" });
    if (this.changes === 0) return res.status(404).json({ message: "Candidate not found" });
    res.json({ message: "Candidate deleted successfully" });
  });
});

// ---------------- Start Server ----------------
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Swagger UI at http://localhost:${PORT}/api-docs`);
});
