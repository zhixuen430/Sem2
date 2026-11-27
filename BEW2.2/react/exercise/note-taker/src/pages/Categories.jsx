import { useState } from "react"

function Categories(){
    const [categories, setCategories] = useState([
        {id: 1, category: "Personal"},
        {id: 2, category: "Work"},
        {id: 3, category: "Ideals"}
    ]);

    const [newCategories, setNewCategories] = useState("")

    const handleAddButtonClick = (e) => {
        e.preventDefault()
        const newCategoriesObject = {
            category: newCategories
        }
        setCategories([...categories, newCategoriesObject])
        addNewCategory("")
    }
    return (
        <div>
            <h1>Manage Categories</h1>
            <label>Add New Category</label>
            <form className="d-flex justify-content-between align-items-center">
                <input 
                type="text" 
                placeholder="Category Name" 
                className="form-control"
                value={newCategories}
                onChange={(e) => setNewCategories(e.target.value)}
                />
                <button className="btn btn-primary" onClick={handleAddButtonClick}>Add</button>
            </form>
            <div>
                <label>Existing Categories ({categories.length})</label>
                
                {categories.map((category) => (
                <div className="d-flex justify-content-between align-items-center" key={category.id}>
                <p>
                {category.category}
                </p>
                <div className="d-flex gap-1">
                <button>
                    <i className="bi bi-pencil-square"></i>
                </button>
                <button>
                    <i className="bi bi-trash"></i>
                </button>
                </div>
                </div>
                ))}
                
                
            </div>
        </div>
    )
    
}

export default Categories