import { useState } from "react";

function Edit() {
    const [edit, setEdit] = useState("All Categories");

    const handleChange = (e) => {
        setEdit(e.target.value)
    }
    return (
        <div>
            <h1>Edit Note</h1>
            <form>
                <label>Title</label>
                <input 
                type="text"
                className="form-control"
                />
                <label>Categories</label>
                <select value={edit} onChange={handleChange}>
                    <option value="all">All Categories</option>
                    <option value="personal">Personal</option>
                    <option value="work">Work</option>
                    <option value="ideas">Ideas</option>
                </select>
            </form>
            
        </div>
        
    )
    
}

export default Edit