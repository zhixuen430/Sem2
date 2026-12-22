const books = [
    { id: 'b1', title: 'Book One', description: 'Description of book one', authorId: 'a1' },
    { id: 'b2', title: 'Book Two', description: 'Description of book two', authorId: 'a2' },
]

// GET /books
exports.getAllBooks = (req, res) => {
  res.json(books);
};

// GET /books/:id
exports.getBookById = (req, res) => {
  const bookId = req.params.id;

  const book = books.find(book => book.id === bookId);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.json(book);
};