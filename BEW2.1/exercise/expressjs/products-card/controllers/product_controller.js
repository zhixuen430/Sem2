let products = [
    {id: 101, name: "Wireless Mouse", price: 79.9, stock: 25},
    {id: 102, name: "Mechanical Keyboard", price: 199.8, stock: 10},
    {id: 103, name: "USB-C Hub", price: 59.9, stock: 0}
]

exports.getAllProducts = (req, res) => {
    res.json(products)
}
exports.getProductById = (req, res) => {
    const productId = req.params.id
    const product = products.find(p => p.id == productId)
    res.json(product)
}
exports.addNewProduct = (req, res) => {
    const newProduct = req.body // Declare a new variable,assign the value as req.body because that req.body is the new javascript object (or product)
    products.push(newProduct) // push the new object into the already existing array of products
    res.status(201).json(newProduct)
}
exports.updateProduct = (req, res) => {
    const productId = req.params.id // Coming from your request url -> /:id
    const product = products.find(p => p.id == productId) // Find the product that matches the ID and assigns that product to a new variable
    if(!product){
        return res.status(404).json({message: "Product not found"})
    } // If no such product,return 404
    const {name, price, stock} = req.body // Destructuring what is inside the body

    // Replacing the values of whatever exists in the body
    if(name !== undefind) product.name = name
    if(price !== undefind) product.price = price
    if(stock !== undefind) product.stock = stock

    res.json(product)
}
exports.deleteProduct = (req, res) => {
    const productId = req.params.id // Coming from your request url -> /:id
    const index = products.findIndex(p => p.id === productId) // Get the index of the product you are trying to find
    if(index === -1){
        return res.status(404).json({message: "Product not found"})
    } // If there is no such product,return 404
    const deletedProduct = products.splice(index, 1)[0] // .splice modifies the existing array,by replacing whatever is at the specified index
    // In this case,instead of replacing it is removing 1 item starting from the index specified
    // You get the index from line 42
    // After you splice and delete it, use  [0] to retain it and pass it back as a new variable,see this at the start of line 47 -> "const deletedProduct"
    res.json({message: "Product deleted", deletedProduct: deletedProduct, newProducts: products}) // Outputs 3 items -> message,the deleted product that was retained as a variable in the line 47 and also the new array of products after deletion
}