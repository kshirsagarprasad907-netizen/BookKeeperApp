# BookKeeper

BookKeeper is a simple library inventory management application built with Node.js, Express, and PostgreSQL.

The application allows users to view books, borrow books, and return books while keeping track of available copies in a PostgreSQL database. Book data is initially imported from the OpenLibrary API using a custom database seeding script. Each book starts with a fixed inventory count, and the application updates availability as books are borrowed or returned. 【1-581c93】【2-341ebd】

---

## Features

- View all books in the library
- Track available copies of each book
- Borrow a book
- Return a book
- Automatically decrease available copies when borrowing
- Automatically increase available copies when returning
- Prevent copies from exceeding the maximum inventory limit
- Store book data in PostgreSQL
- Import books from the OpenLibrary API
- Prevent duplicate book records during seeding

---

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Bootstrap 5
- OpenLibrary API
- JavaScript (ES Modules)

---

## Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd bookKeeper
```

Install dependencies:

```bash
npm install
```

---

## Database Setup

Create a PostgreSQL database named:

```sql
bookkeeper
```

Create the books table:

```sql
CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    openlibrary_id VARCHAR(100) UNIQUE,
    title TEXT NOT NULL,
    author TEXT,
    publish_year INT,
    cover_id INT,
    copies INT DEFAULT 5
);
```
(Optional) If you need to reduce the number of books from 100, run 'modify.js'

## Create a `.env` file in the root directory and add the following variables:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=bookkeeper
DB_USER=your_username
DB_PASSWORD=your_password
```

---

## Seed the Database

The project includes a custom seeding script that fetches book data from the OpenLibrary API and stores it in PostgreSQL.

Run:

```bash
npm run seed
```

The script:

1. Connects to PostgreSQL
2. Fetches 100 books from OpenLibrary
3. Inserts books into the database
4. Prevents duplicate entries
5. Closes the database connection

---

## Running the Application

Start the server:

```bash
npm start
```

Visit:

```text
http://localhost:3000
```

---

## How Borrowing Works

Each book has a `copies` value representing available inventory.

### Borrow

When a user clicks **Borrow**:

```text
copies = copies - 1
```

A book cannot be borrowed once available copies reach zero.

### Return

When a user clicks **Return**:

```text
copies = copies + 1
```

A book cannot exceed the maximum inventory limit of 5 copies.

---

## API Used

OpenLibrary Search API

Example request:

```text
https://openlibrary.org/search.json?q=programming&limit=100
```

Data extracted from the API:

- Book ID
- Title
- Author
- First Publish Year
- Cover ID

---

## What I Learned

While building this project I practiced:

- Node.js fundamentals
- Express.js backend development
- PostgreSQL database integration
- SQL queries and updates
- Database seeding
- Consuming external APIs
- Working with JSON data
- Using Async/Await
- Using npm scripts
- Managing inventory counts
- Preventing duplicate database records

---

## Future Improvements

- Search books by title
- Filter books by author
- Add book categories
- Add authentication and user accounts
- Track borrowing history
- Add pagination for large collections
- Deploy to a cloud hosting platform

---

## Author

**Prasad K**

Built as a learning project to gain hands-on experience with backend development, database management, API integration, and inventory management concepts using Node.js, Express, and PostgreSQL.