/*
Steps
1.Write the import statements and create the express app
2.Use the router imported at root path ('/')
3.Declare the port as a variable -> 3000 0r 3001
4.Start the app -> .listen (?)
*/

const express = require("express") // Import express package
const route = require("./routes/route") // Import route from route.js
const app = express() // Create the express app

app.use('/', route)

const port = 3000
app.listen(port, ()=> {
    console.log(`Server started at http://localhost:${port}`)
})