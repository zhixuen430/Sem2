const express = require('express')
const course_controller = require("../controllers/course_controller")
const router = express.Router()

router.use(express.json())

router.get("/", course_controller.getAllCourse)

router.get("/:id", course_controller.getOneCourse)

router.post("/", course_controller.createCourse)

router.put("/:id", course_controller.updateCourse)

router.delete("/:id", course_controller.deleteCourse)

module.exports = router