const Booking = require("../models/Booking")
const Event = require("../models/Event")
const Venue = require("../models/Venue")

exports.allBookings = async (req, res) => {
    try{
        let requestQuery = {}

        // Admin can see everyone's bookings
        // User only can see thier own bookings

        if(req.user.role !== "admin"){
            requestQuery = { user: req.user._id}
        }

        const bookings = await Booking.find(requestQuery)
            .populate({ 
                path: "event", 
                populate: {path: "venue"}
            })
            .populate("user", "name email")

            res.json(bookings)
    }catch(err){
        res.status(400).json({ error: err.message})
    }
}

exports.getBookingById = async (req, res) => {
    try{
        const booking = await Booking.findById(req.params.id)

        if(!booking){
           return res.status(404).json({ error: "Booking not found"})
        }
        // Check owner or admin
        if(
            !booking.user.equals(req.user._id) &&
            req.user.role !== "admin"
        ){
            return res.status(403).json({ error: "This is not your booking"})
        }

        await booking.populate({
            path: "event",
            populate:{path: "venue"}
        })
        await booking.populate("user", "name email")

        res.json(booking)
    }catch(err){
        res.status(400).json({ error: err.message})
    }
}

exports.createBooking = async (req, res) => {
    try{
        const event = await Event.findById(req.body.event)

        if(!event){
            return res.status(404).json({ error: "Event not found"})
        }

        // Check past event

        if(event.date < new Date()){
            return res.status(400).json({ error: "Cannot book a past event"})
        }

        const venue = await Venue.findById(event.venue)

        if(!venue){
            return res.status(404).json({ error: "Venue not found"})
        }

        // Find existing tickets for this event

        const bookings = await Booking.find({ event: event._id})

        // Calculate total tickets

        const totalTickets = bookings.reduce((total, booking) => {
            return total + booking.tickets
        }, 0)

        // Check venue capacity

        if(totalTickets + req.body.tickets > venue.capacity){
            return res.status(400).json({ error: "Not enough seats available"})
        }

        // Create booking
        
        const newBookings = new Booking({
            event: req.body.event,
            user: req.user._id,
            tickets: req.body.tickets
        })

        await newBookings.save()

        res.status(201).json(newBookings)
    }catch(err){
        res.status(400).json({ error: err.message})
    }
}

exports.updateBooking = async (req, res) => {
    try{
        const booking = await Booking.findById(req.params.id)

        if(!booking){
            return res.status(404).json({ error: "Booking not found"})
        }

        // Only owner can update
        if(!booking.user.equals(req.user._id)){
            return res.status(403).json({ error: "This is not your booking"})
        }

        // Only tickets can update
        if(req.body.tickets !== undefined){
            booking.tickets = req.body.tickets
        }

        await booking.save()

        res.json(booking)
    }catch(err){
        res.status(400).json({ error: err.message})
    }  
}

exports.deleteBooking = async (req, res) => {
    try{
        const booking = await Booking.findById(req.params.id)

        if(!booking){
            return res.status(404).json({ error: "Booking not found"})
        }

        if(
            !booking.user.equals(req.user._id) &&
            req.user.role !== "admin"
        ){
            return res.status(403).json({ error: "This is not your booking"})
        }

        await booking.deleteOne()

        const existingBooking = await Booking.find()

        const response = {
            message: "Booking Deleted",
            deletedBooking: booking,
            existingBooking: existingBooking
        }

        res.json(response)
    }catch(err){
        res.status(400).json({ error: err.message})
    }
}