const express = require("express")

const booking_controllers = require("../controllers/booking_controllers")

const auth = require("../middlewares/auth")

const router = express.Router()

router.use(express.json())

router.get("/", auth, booking_controllers.allBookings)

router.get("/:id", auth, booking_controllers.getBookingById)

router.post("/", auth, booking_controllers.createBooking)

router.put("/:id", auth, booking_controllers.updateBooking)

router.delete("/:id", auth, booking_controllers.deleteBooking)

module.exports = router