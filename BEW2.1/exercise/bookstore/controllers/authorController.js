const authors = [
    { id: 'a1', name: 'Author One', bio: 'Bio of Author One' },
    { id: 'a2', name: 'Author Two', bio: 'Bio of Author Two' },
]

// GET /books
exports.getAllAuthors = (req, res) => {
  res.json(authors);
};

// GET /books/:id
exports.getAuthorById = (req, res) => {
  const authorId = req.params.id;

  const author = authors.find(author => author.id === authorId);

  if (!author) {
    return res.status(404).json({ message: 'Author not found' });
  }

  res.json(author);
};