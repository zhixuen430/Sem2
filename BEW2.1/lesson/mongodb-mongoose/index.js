const mongoose = require("mongoose")
const Blog = require("./models/Blog")

mongoose
    .connect("mongodb+srv://realme0105391061_db_user:fEBxaiTT0wa5aM0e@b19-xuen.guplper.mongodb.net/mongoose-blog")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err))

const saveNewBlog = async() => {
    const article = new Blog({
        title: "Awesome Post!",
        slug: "awesome-post",
        published: true,
        aythor: "Test Author",
        content: "This is the best post ever",
        tags: ["featured", "announcement"],
    });
    await article.save();
};

const getAllBlogs = async () => {
    const allArticles = await Blog.find({})
    console.log(allArticles)
}

// getAllBlogs()

const getOneBlog = async () => {
    const oneArticle = await Blog.findOne({});
    console.log(oneArticle);
}

const getOneBlogById = async () => {
    const article = await Blog.findById("6b1a13233279ba09dd160c1d")
    console.log(article)
}

const updateBlogById = async () => {
    const article = await Blog.findById("6b1a41cc49f6050fcd3ccaac")
    article.title = "The Most Awesome post Ever!!"
    article.save()
    console.log(article)
}

const deleteBlog = async () => {
    const article = await Blog.findByIdAndDelete("6b1a13233279ba09dd160c1d")
    console.log(article)
}

const deleteManyBlogs = async () => {
    const deletedBlogs = await Blog.deleteMany({title: "Awesome Post!"})
    console.log(deletedBlogs)
}

const createerrorBlog = async () => {
    const errorBlog = new Blog({
        title: "ABC123",
        slug: "This-IsA-New-Post",
        author: "Morgan Freeman",
    })
    await errorBlog.save()
    console.log(errorBlog)
}
// createerrorBlog()
// deleteManyBlogs()
// deleteBlog()
updateBlogById()
// getOneBlogById()
// getOneBlog()


// saveNewBlog()
