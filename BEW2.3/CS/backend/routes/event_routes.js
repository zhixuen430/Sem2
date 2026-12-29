const express = require("express")

const event_controllers = require("../controllers/event_controllers")

const auth = require("../middlewares/auth")

const admin = require("../middlewares/admin")

const router = express.Router()

router.use(express.json())

router.get("/", event_controllers.getAllEvents)

router.get("/:id", event_controllers.getEventsById)

router.post("/", auth, admin, event_controllers.createEvent)

router.put("/:id", auth, admin, event_controllers.updateEvent)

router.delete("/:id", auth, admin, event_controllers.deleteEvent)

module.exports = router