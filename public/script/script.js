const booksContainer = document.getElementById("booksContainer");
const MAX_COPIES = 5;

//LOAD ALL BOOKS

async function loadBooks() {
  try {
    const response = await fetch("/api/books");
    const books = await response.json();
    renderBooks(books);
  } catch (err) {
    console.error(err);
  }
}

//RENDER BOOKS

function renderBooks(books) {
  booksContainer.innerHTML = "";
  books.forEach((book) => {
    const borrowDisabled = book.copies <= 0 ? "disabled" : "";
    const returnDisabled = book.copies >= MAX_COPIES ? "disabled" : "";

    booksContainer.innerHTML += `
        <div class="col-xl-2 col-md-4 col-lg-3 col-sm-6">
            <div class="card h-100 mt-2">
                <img
                    src="https://covers.openlibrary.org/b/id/${book.cover_id}-L.jpg" class="card-img-top" alt="${book.title}">
                <div class="card-body d-flex flex-column">
                    <h6>
                        Copies Available:
                        ${book.copies}
                    </h6>

                    <h5 class="card-title">
                        ${book.title}
                    </h5>

                    <p class="card-text">
                        ${book.author}
                    </p>

                    <div class="d-flex gap-2 mt-auto">
                        <button
                            class="btn btn-primary borrow-btn"
                            data-id="${book.openlibrary_id}"
                            ${borrowDisabled} >
                            Borrow
                        </button>
                        <button
                            class="btn btn-success return-btn"
                            data-id="${book.openlibrary_id}"
                            ${returnDisabled}>
                            Return
                        </button>
                    </div>
                </div>
            </div>
        </div>
        `;
  });

  attachEvents();
}

//BORROW function

async function borrowBook(bookId) {
  try {
    const response = await fetch(
      `/api/books/${encodeURIComponent(bookId)}/borrow`,
      {
        method: "POST",
      },
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    loadBooks();
  } catch (err) {
    console.error(err);
  }
}

//Return function

async function returnBook(bookId) {
  try {
    const response = await fetch(
      `/api/books/${encodeURIComponent(bookId)}/return`,
      {
        method: "POST",
      },
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    loadBooks();
  } catch (err) {
    console.error(err);
  }
}

//ATTACH EVENTS

function attachEvents() {
  document.querySelectorAll(".borrow-btn").forEach((button) => {
    button.addEventListener("click", () => {
      borrowBook(button.dataset.id);
    });
  });

  document.querySelectorAll(".return-btn").forEach((button) => {
    button.addEventListener("click", () => {
      returnBook(button.dataset.id);
    });
  });
}

loadBooks();
