const express = require("express")

const instructor_controller = require("../controllers/instructor_controller")

const router = express.Router()

router.use(express.json())

router.get("/", instructor_controller.getAllInstructor)

router.get("/:id", instructor_controller.getOneInstructor)

router.post("/", instructor_controller.createInstructor)

router.put("/:id", instructor_controller.updateInstructor)

router.delete("/:id", instructor_controller.deleteInstructor)

module.exports = router