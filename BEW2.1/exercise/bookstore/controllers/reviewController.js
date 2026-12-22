const reviews = [
    { id: 'r1', text: 'Amazing book!', bookId: 'b1' },
    { id: 'r2', text: 'Decent read.', bookId: 'b2' },
]

exports.getAllReviews = (req, res) => {
    res.json(reviews)
}

exports.getReviewById = (req, res) => {
  const reviewId = req.params.id;

  const review = reviews.find(review => review.id === reviewId);

  if (!review) {
    return res.status(404).json({ message: 'Review not found' });
  }

  res.json(review);
};