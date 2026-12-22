/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("b19-vsc-cms");

// Create a new document in the collection.
db.getCollection("articles").insertOne({
    title: "Introduction to MongoDB",
    content: "MongoDB is NoSQL Database",
    author: "John Doe",
    publishedDate: "2023-08-30"
});
