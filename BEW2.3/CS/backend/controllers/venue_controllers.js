const Venue = require("../models/Venue")
const Event = require("../models/Event")

exports.getAllVenue = async (req, res) => {
    res.json(await Venue.find())
}

exports.getVenueById = async (req, res) => {
    try{
        const venue = await Venue.findById(req.params.id)
        if(!venue) {
            return res.status(404).json({ error: "Venue not found"})
        }
        res.json(venue)
    }catch(err){
        res.status(400).json({ error: err.message})
    }
}

exports.createVenue = async (req, res) => {
    try{
        const newVenue = new Venue(req.body)
        await newVenue.save()
        res.status(201).json(newVenue)
    }catch(err){
        res.status(400).json({ error: err.message})
    }
}

exports.updateVenue = async (req, res) => {
    try{
        const venueId = req.params.id
        const venue = await Venue.findById(venueId)

        if(!venue){
            return res.status(404).json({ error: "Venue not found"})
        }
        const { name, address, city, capacity} = req.body

        if(name !== undefined) venue.name = name
        if(address !== undefined) venue.address = address
        if(city !== undefined) venue.city = city
        if(capacity !== undefined) venue.capacity = capacity

        await venue.save()
        res.json(venue)
    }catch(err){
        res.status(400).json({ error: err.message})
    } 
}

exports.deleteVenue = async (req, res) => {
    try{
        const venueId = req.params.id
        const venue = await Venue.findById(venueId)

        if(!venue) {
            return res.status(404).json({ error: "Venue not found"})
        }

        // Check if the venue has events

        const events = await Event.find({ venue: venue._id})

        if(events.length > 0){
            return res.status(400).json({ error: "Cannot delete venue because it still has events"})
        }

        await venue.deleteOne()

        const existingVenue = await Venue.find()

        const response = {
            message: "Venue Deleted",
            deletedVenue: venue,
            existingVenue: existingVenue
        }
        res.json(response)
    }catch(err){
        res.status(400).json({ error: err.message})
    }   
}