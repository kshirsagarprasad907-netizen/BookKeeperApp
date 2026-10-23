import express from "express";
import pg from "pg";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

dotenv.config()

const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

const MAX_COPIES = 5;

/*
==========================
MIDDLEWARE
==========================
*/

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

/*
==========================
DATABASE CONNECTION
==========================
*/

db.connect()
  .then(() => {
    console.log("Connected to database");
  })
  .catch((err) => {
    console.error("Database connection error:", err);
  });

/*
==========================
HOME PAGE
==========================
*/

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

/*
==========================
GET ALL BOOKS
==========================
*/

app.get("/api/books", async (req, res) => {
  try {

    const result = await db.query(`
      SELECT *
      FROM books
      ORDER BY title
    `);

    res.json(result.rows);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: "Failed to fetch books"
    });

  }
});

/*
==========================
GET ONE BOOK
==========================
*/

app.get("/api/books/:bookId", async (req, res) => {

  const { bookId } = req.params;

  try {

    const result = await db.query(
      `
      SELECT *
      FROM books
      WHERE openlibrary_id = $1
      `,
      [bookId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.json(result.rows[0]);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: "Failed to fetch book"
    });

  }
});

/*
==========================
BORROW BOOK
==========================
*/

app.post("/api/books/:bookId/borrow", async (req, res) => {

  const { bookId } = req.params;

  try {

    const result = await db.query(
      `
      UPDATE books
      SET copies = copies - 1
      WHERE openlibrary_id = $1
      AND copies > 0
      RETURNING *
      `,
      [bookId]
    );

    if (result.rowCount === 0) {
      return res.status(400).json({
        success: false,
        message: "No copies available"
      });
    }

    res.json({
      success: true,
      book: result.rows[0]
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Borrow operation failed"
    });

  }
});

/*
==========================
RETURN BOOK
==========================
*/

app.post("/api/books/:bookId/return", async (req, res) => {

  const { bookId } = req.params;

  try {

    const result = await db.query(
      `
      UPDATE books
      SET copies = copies + 1
      WHERE openlibrary_id = $1
      AND copies < $2
      RETURNING *
      `,
      [bookId, MAX_COPIES]
    );

    if (result.rowCount === 0) {
      return res.status(400).json({
        success: false,
        message: "Maximum copies reached"
      });
    }

    res.json({
      success: true,
      book: result.rows[0]
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Return operation failed"
    });

  }
});

/*
==========================
SERVER START
==========================
*/

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});