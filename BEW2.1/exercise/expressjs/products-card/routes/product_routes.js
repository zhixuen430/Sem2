const express = require("express")
const product_controller = require("../controllers/product_controller")

const router = express.Router()
router.use(express.json())

router.get("/", product_controller.getAllProducts)
router.get("/", product_controller.getProductById)
router.post("/", product_controller.addNewProduct)
router.put("/", product_controller.updateProduct)
router.delete("/", product_controller.deleteProduct)