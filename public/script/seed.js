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

async function seedDatabase() {
  try {
    await db.connect();

    console.log("Connected to database");

    const response = await fetch(
      "https://openlibrary.org/search.json?q=programming&limit=100"
    );

    const data = await response.json();

    console.log(`Fetched ${data.docs.length} books`);

    for (const book of data.docs) {
      await db.query(
        `
        INSERT INTO books
        (
          openlibrary_id,
          title,
          author,
          publish_year,
          cover_id,
          copies
        )
        VALUES ($1,$2,$3,$4,$5,$6)
        ON CONFLICT (openlibrary_id)
        DO NOTHING
        `,
        [
          book.key,
          book.title,
          book.author_name?.[0] || null,
          book.first_publish_year || null,
          book.cover_i || null,
          1 
        ]
      );
    }

    console.log("Database seeded successfully");
  } catch (err) {
    console.error(err);
  } finally {
    await db.end();
    console.log("Database connection closed");
  }
}

seedDatabase();
