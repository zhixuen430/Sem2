const express = require('express')

const router = express.Router()

// Router-Level middleware
router.use((req, res, next) => {
    console.log("Router-Level middleware being executed")
    next()
}) // This middleware will only exucute if you are accessing a route in this router

// Route-Level middeleware
const routeLevelMiddleware = (req, res, next) => {
    console.log("Only /api/user route will see this console log message")
    next()
}

router.get("/user", routeLevelMiddleware, (req, res) => {
    res.send("User Page Route")
})
router.get("user/:userId", (req, res) => {
    res.send(`User ID: ${req.params.userId}`)
})
module.exports = router