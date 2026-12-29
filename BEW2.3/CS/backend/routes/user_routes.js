const express = require("express")

const user_controllers = require("../controllers/user_controllers")

const auth = require("../middlewares/auth")

const router = express.Router()

router.use(express.json())

router.get("/me", auth, user_controllers.me)

router.post("/register", user_controllers.register)

router.post("/login", user_controllers.login)

module.exports = router