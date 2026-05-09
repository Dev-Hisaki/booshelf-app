// Do your work here...
// console.log('Hello, world!');

const RENDER_EVENT = "render-event";
const STORAGE_KEY = "library-key";

let books = [];

document.addEventListener("DOMContentLoaded", function () {
  const addButton = document.getElementById("bookForm");
  const searchForm = document.getElementById("searchBook");

  if (isStorageExist()) {
    loadBooks();
  } else {
    alert(
      "Your browser doesn't support Web Storage feature. Please update your browser or use another browser to proceed.",
    );
  }

  addButton.addEventListener("submit", function (event) {
    event.preventDefault();
    addBook();
  });

  addButton.addEventListener("submit", function (event) {
    event.preventDefault();

    const inputValue = document
      .getElementById("searchBookTitle")
      .value.toLowerCase();

    if (inputValue == undefined) {
      loadBooks();
      return;
    } else {
      loadFilteredBooks(inputValue);
    }
  });
});

document.addEventListener(RENDER_EVENT, function () {
  const uncompletedBookList = document.getElementById("incompleteBookList");
  const completedBookList = document.getElementById("completeBookList");

  uncompletedBookList.innerHTML = "";
  completedBookList.innerHTML = "";

  for (const book of books) {
    const bookList = createListElement(book);
    if (!book.isComplete) {
      uncompletedBookList.append(bookList);
    } else {
      completedBookList.append(bookList);
    }
  }
});

function saveBooks() {
  if (isStorageExist()) {
    const parsedBooks = JSON.stringify(books);

    localStorage.setItem(STORAGE_KEY, parsedBooks);
  }
}

function loadBooks() {
  let storageData = JSON.parse(localStorage.getItem(STORAGE_KEY));

  if (storageData !== null) {
    for (data of storageData) {
      books.push(data);
    }
  }

  document.dispatchEvent(new Event(RENDER_EVENT));
}

function loadFilteredBooks(inputValue) {
  books = books.filter((book) =>
    book.title.toLowerCase().includes(inputValue.toLowerCase()),
  );

  document.dispatchEvent(new Event(RENDER_EVENT));
}

function isStorageExist() {
  if (typeof Storage === undefined) {
    alert("Your browser doesnt support web storage");
    return false;
  } else {
    return true;
  }
}

function generateId() {
  return +new Date();
}

function createBookObject(id, title, author, year, isComplete) {
  return { id, title, author, year, isComplete };
}

function findBookIndex(bookId) {
  return books.findIndex((books) => books.id === bookId);
}

function createListElement(book) {
  const id = book.id;
  const title = book.title;
  const author = book.author;
  const year = book.year;
  const isComplete = book.isComplete;

  const bookContainer = document.createElement("div");
  const bookActionContainter = document.createElement("div");
  const titleText = document.createElement("h3");
  const authorText = document.createElement("p");
  const yearText = document.createElement("p");

  bookContainer.setAttribute("data-bookid", `${id}`);
  bookContainer.setAttribute("data-testid", "bookItem");
  titleText.setAttribute("data-testid", "bookItemTitle");
  authorText.setAttribute("data-testid", "bookItemAuthor");
  yearText.setAttribute("data-testid", "bookItemYear");

  titleText.innerText = `${title}`;
  authorText.innerText = `Penulis: ${author}`;
  yearText.innerText = `${year}`;

  if (book.isComplete) {
    const undoButton = document.createElement("button");
    const deleteButton = document.createElement("button");
    const editButton = document.createElement("button");

    undoButton.setAttribute("data-testid", "bookItemIsCompleteButton");
    deleteButton.setAttribute("data-testid", "bookItemDeleteButton");
    editButton.setAttribute("data-testid", "bookItemEditButton");

    undoButton.innerText = "Undo Mark";
    deleteButton.innerText = "Delete";
    editButton.innerText = "Edit Details";

    undoButton.addEventListener("click", () => undoMark(book.id));
    deleteButton.addEventListener("click", () => removeBook(book.id));
    editButton.addEventListener("click", () => editBookDetail(book.id));

    bookActionContainter.append(undoButton, deleteButton, editButton);
  } else {
    const isCompleteButton = document.createElement("button");
    const deleteButton = document.createElement("button");
    const editButton = document.createElement("button");

    isCompleteButton.setAttribute("data-testid", "bookItemIsCompleteButton");
    deleteButton.setAttribute("data-testid", "bookItemDeleteButton");
    editButton.setAttribute("data-testid", "bookItemEditButton");

    isCompleteButton.innerText = "Finish Book";
    deleteButton.innerText = "Delete";
    editButton.innerText = "Edit Details";

    isCompleteButton.addEventListener("click", () => markFinish(book.id));
    deleteButton.addEventListener("click", () => removeBook(book.id));
    editButton.addEventListener("click", () => editBookDetail(book.id));

    bookActionContainter.append(isCompleteButton, deleteButton, editButton);
  }

  bookContainer.append(titleText);
  bookContainer.append(authorText);
  bookContainer.append(yearText);
  bookContainer.append(bookActionContainter);

  return bookContainer;
}

function addBook() {
  const bookId = generateId();
  const bookTitle = document.getElementById("bookFormTitle").value;
  const bookAuthor = document.getElementById("bookFormAuthor").value;
  const bookYear = document.getElementById("bookFormYear").value;
  const bookStatus = document.getElementById("bookFormIsComplete").checked;

  const bookObject = createBookObject(
    bookId,
    bookTitle,
    bookAuthor,
    bookYear,
    bookStatus,
  );
  books.push(bookObject);
  document.dispatchEvent(new Event(RENDER_EVENT));

  saveBooks();
}

function removeBook(bookId) {
  const id = books.findIndex((book) => book.id === bookId);

  books.splice(id, 1);
  document.dispatchEvent(new Event(RENDER_EVENT));

  saveBooks();
}

function markFinish(bookId) {
  const target = books[findBookIndex(bookId)];

  if (target == null) return alert("Cannot find index target");

  target.isComplete = true;
  document.dispatchEvent(new Event(RENDER_EVENT));

  saveBooks();
}

function undoMark(bookId) {
  const target = books[findBookIndex(bookId)];

  if (target == null) return alert("Cannot find index target");

  target.isComplete = false;
  document.dispatchEvent(new Event(RENDER_EVENT));

  saveBooks();
}
