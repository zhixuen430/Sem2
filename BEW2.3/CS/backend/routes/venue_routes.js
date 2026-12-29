const express = require("express")

const venue_controllers = require("../controllers/venue_controllers")

const auth = require("../middlewares/auth")

const admin = require("../middlewares/admin")

const router = express.Router()

router.use(express.json())

router.get("/", venue_controllers.getAllVenue)

router.get("/:id", venue_controllers.getVenueById)

router.post("/", auth, admin, venue_controllers.createVenue)

router.put("/:id", auth, admin, venue_controllers.updateVenue)

router.delete("/:id", auth, admin, venue_controllers.deleteVenue)

module.exports = router