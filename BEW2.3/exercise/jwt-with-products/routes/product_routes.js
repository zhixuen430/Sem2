const express = require("express")
const product_controller = require("../controllers/Product_controller")
const auth = require("../middlewares/auth")

const router = express.Router()

router.use(express.json())

router.get("/", auth, product_controller.allProducts)
router.get("/:id", auth, product_controller.getProductById)

router.post("/", auth, product_controller.createProduct)
router.post("/:id", auth, product_controller.updateProduct)
router.delete("/:id", auth, product_controller.deleteProduct)

module.exports = router