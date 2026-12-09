const express = require('express');


const bookCopyController = require('./controllers/bookCopyController');
const bookController = require('./controllers/bookController');
const authorController = require('./controllers/authorController');
const publisherController = require('./controllers/publisherController');

const app = express();
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Welcome to the Book Category API');
});

app.get('/categories', (req, res) => {
    res.json([
        { id: 1, name: 'Fiction' },
        { id: 2, name: 'Non-Fiction' },
        { id: 3, name: 'Biography' }
    ]);
});

app.get('/about', (req, res) => {
    res.send('Hi, Learning back end development. Testing my code');
});

app.get('/authors', authorController.getAllAuthors);

app.get('/authors/:id', authorController.getAuthorById);
// POST a new author
app.post('/authors', authorController.createAuthor);
// PUT: change an author's name
app.put('/authors/:id', authorController.updateAuthor);

app.delete('/authors/:id', authorController.deleteAuthor);
// GET all publishers
app.get('/publishers', publisherController.getAllPublishers);
// GET a specific publisher
app.get('/publishers/:id', publisherController.getPublisherById);


// POST a new publisher
app.post('/publishers', publisherController.createPublisher);
// PUT: change a publisher's name
app.put('/publishers/:id', publisherController.updatePublisher);
// DELETE a publisher
app.delete('/publishers/:id', publisherController.deletePublisher);
// GET all books
app.get('/books', bookController.getAllBooks);

// GET one book by ISBN
app.get('/books/:isbn', bookController.getBookByIsbn);

// POST a new book and its author, in one transaction
app.post('/books', bookController.createBook);

app.put('/books/:isbn', bookController.updateBook);

app.post('/books/:isbn/copies', bookCopyController.createCopy);

// GET one copy of a book
app.get('/books/:isbn/copies/:copyNo', bookCopyController.getCopy);

// PUT: change one copy's rental rate
app.put('/books/:isbn/copies/:copyNo', bookCopyController.updateRate);

app.delete('/books/:isbn/copies/:copyNo', bookCopyController.deleteCopy);


app.put('/books/:isbn/copies/:copyNo/rent', bookCopyController.rentCopy);

app.put('/books/:isbn/copies/:copyNo/return', bookCopyController.returnCopy);

app.listen(3000, () => {
    console.log('Listening on port 3000');
});