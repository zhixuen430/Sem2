const express = require("express")
const mongoose = require("mongoose")
const Blog = require("./models/Blog")
const Comment = require("./models/Comment")

const app = express()
const PORT = 3000

const getAllBlog = async () => {
    const blogPost = await Blog.findById("6b21ef706391589f9dc2490e").populate("comments")
    console.log(blogPost)
}

const saveNewBlogError = async () => {
    const newBlogWithError = new Blog({
        title: 123
    })
    newBlogWithError.save()
    .then(() => console.log("Blog post saved!"))
    .catch(e => console.log(e))
}

const findBlogWithError = async () => {
    try{
        const blogWithError = await Blog.findOne({ title: "Non-Existent Article"})
        console.log(blogWithError)
    }catch(err){
        console.log(err)
    }
}

mongoose
    .connect("mongodb+srv://realme0105391061_db_user:fEBxaiTT0wa5aM0e@b19-xuen.guplper.mongodb.net/")
    .then(() => {
        console.log("MongoDB Connected")
        app.listen(PORT, async () => {
            getAllBlog()
            saveNewBlogError()
            console.log(`Server is running at http://localhost:${PORT}`)
        })
    })
    .catch((e) => console.log(e))