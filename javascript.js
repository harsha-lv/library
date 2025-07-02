const myLibrary=[]

function Book(title, author, pages, read, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;
    this.info = function() {
        return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? 'read' : 'not read yet'}`;
    };
}

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read, crypto.randomUUID());
    myLibrary.push(book);
}

addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 295, true);
addBookToLibrary('The Lord of the Rings', 'J.R.R. Tolkien', 1178, false);
addBookToLibrary('1984', 'George Orwell', 328, true);
addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 281, false);
addBookToLibrary('The Great Gatsby', 'F. Scott Fitzgerald', 180, true);

const bookCard = document.querySelector('.book-card');
const bookTitle = document.createElement('div');
bookTitle.classList.add('book-title');
bookCard.appendChild(bookTitle);
const bookAuthor = document.createElement('div');
bookAuthor.classList.add('book-author');
bookCard.appendChild(bookAuthor);
const bookPages = document.createElement('div');
bookPages.classList.add('book-pages');
bookCard.appendChild(bookPages);
const bookRead = document.createElement('div');
bookRead.classList.add('book-read');
bookCard.appendChild(bookRead);
const nextButton = document.createElement('button');
nextButton.textContent = 'Next';
bookCard.appendChild(nextButton);
const previousButton = document.createElement('button');
previousButton.textContent = 'Previous';
bookCard.appendChild(previousButton);

function displayBook(book) {
    bookTitle.textContent = book.title;
    bookAuthor.textContent = `Author: ${book.author}`;
    bookPages.textContent = `Pages: ${book.pages}`;
    bookRead.textContent = `Read: ${book.read ? 'Yes' : 'No'}`;
}

function displayLibrary(){
    displayBook(myLibrary[0]);
    nextButton.addEventListener('click', () => {
        const currentIndex = myLibrary.findIndex(book => book.title === bookTitle.textContent);
        const nextIndex = (currentIndex + 1) % myLibrary.length;
        displayBook(myLibrary[nextIndex]);
    })
    previousButton.addEventListener('click', () => {
        const currentIndex = myLibrary.findIndex(book => book.title === bookTitle.textContent);
        const previousIndex = (currentIndex - 1 + myLibrary.length) % myLibrary.length;
        displayBook(myLibrary[previousIndex]);
    });
}

displayLibrary();






