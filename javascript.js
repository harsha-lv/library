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

Book.prototype.toggleReadStatus = function () {
    this.read = !this.read;
};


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
const misc=document.querySelector('.misc');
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
const previousButton = document.createElement('button');
previousButton.textContent = 'Previous';
bookCard.appendChild(previousButton);
const nextButton = document.createElement('button');
nextButton.textContent = 'Next';
bookCard.appendChild(nextButton);
const addButton=document.createElement('button');
addButton.textContent='Add';
misc.appendChild(addButton);
const addDialog=document.querySelector('#add');
const form=document.querySelector('form');
const removeButton = document.createElement('button');
removeButton.textContent = 'Remove';
bookCard.appendChild(removeButton);
const toggleReadButton = document.createElement('button');
toggleReadButton.textContent = 'Toggle Read Status';
bookCard.appendChild(toggleReadButton);


function displayBook(book) {
    bookCard.setAttribute('data-id', book.id);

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

addButton.addEventListener("click", ()=>{
    addDialog.showModal();
})

form.addEventListener('submit', (e)=>{
    e.preventDefault();
    
    const title = document.querySelector('#title-add').value;
    const author = document.querySelector('#author-add').value;
    const pages = parseInt(document.querySelector('#pages-add').value, 10);
    const readValue = document.querySelector('input[name="read"]:checked').value;
    const r=readValue==="Yes";

    addBookToLibrary(title, author, pages, r);
    addDialog.close();
    displayBook(myLibrary[myLibrary.length - 1]);    
})

removeButton.addEventListener('click', () => {
    const bookId = bookCard.getAttribute('data-id');

    // Find index of the book with that ID
    const index = myLibrary.findIndex(book => book.id === bookId);

    if (index !== -1) {
        myLibrary.splice(index, 1); // Remove the book from the array

        // Optional: show the next book, or handle if library is now empty
        if (myLibrary.length > 0) {
            displayBook(myLibrary[index % myLibrary.length]);
        } else {
            bookTitle.textContent = '';
            bookAuthor.textContent = '';
            bookPages.textContent = '';
            bookRead.textContent = '';
            bookCard.removeAttribute('data-id');
        }
    }
});

toggleReadButton.addEventListener('click', () => {
    const bookId = bookCard.getAttribute('data-id');
    const book = myLibrary.find(book => book.id === bookId);

    if (book) {
        book.toggleReadStatus();      
        displayBook(book);            
    }
});
