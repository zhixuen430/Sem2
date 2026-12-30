const express = require("express")
const mongoose = require("mongoose")
const venue_routes = require("./routes/venue_routes")
const event_routes = require("./routes/event_routes")
const user_routes = require("./routes/user_routes")
const booking_routes = require("./routes/booking_routes")
require("dotenv").config()

const app = express()
const PORT = 3000

app.use('/venues', venue_routes)
app.use('/events', event_routes)
app.use('/user', user_routes)
app.use('/bookings', booking_routes)

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDb Connected")
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`)
        })
    })
    .catch((e) => console.log(e))