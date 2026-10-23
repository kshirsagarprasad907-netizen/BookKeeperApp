import pg from "pg";
import dotenv from "dotenv"

dotenv.config()

const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

db.connect();

async function modifyBooks() {
  try {
    // Keep only first 30 books
    await db.query(`
      DELETE FROM books
      WHERE id NOT IN (
        SELECT id
        FROM books
        ORDER BY id
        LIMIT 30
      )
    `);

    // Set copies to 5
    await db.query(`
      UPDATE books
      SET copies = 5
    `);

    const result = await db.query(`
      SELECT COUNT(*) as total_books
      FROM books
    `);

    console.log(
      `Done. Books remaining: ${result.rows[0].total_books}`
    );
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
}

modifyBooks();