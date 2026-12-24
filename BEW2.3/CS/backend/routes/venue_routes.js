const express = require("express")

const venue_controllers = require("../controllers/venue_controllers")

const router = express.Router()

router.use(express.json())

router.get("/", venue_controllers.getAllVenue)

router.get("/:id", venue_controllers.getVenueById)

router.post("/", venue_controllers.createVenue)

router.put("/:id", venue_controllers.updateVenue)

router.delete("/:id", venue_controllers.deleteVenue)

module.exports = router