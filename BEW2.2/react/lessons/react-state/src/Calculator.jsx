import { useState } from "react"

export default function Calculator() {
    const [count , setCount] = useState(0)
    const [inputValue , setInputValue] = useState(0)

    const addButtonClick = (e) => {
        e.preventDefault()
        setCount((count) => count + Number(inputValue))
    }
    const subtractButtonClick = (e) => {
        e.preventDefault()
        setCount((count) => count - Number(inputValue))
    }
    const multiplyButtonClick = (e) => {
        e.preventDefault()
        setCount((count) => count * Number(inputValue))
    }
    const divideButtonClick = (e) => {
        e.preventDefault()
        setCount((count) => count / Number(inputValue))
    }
    const resetButtonClick = (e) => {
        e.preventDefault()
        setCount((count) => count - count)
    }

    return (
        <div>
            <h2>Addition Calculator</h2>
            <p>Current value is {count}</p>
            <input 
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)} />
            <br />
            <button onClick={addButtonClick}>Add (+)</button>
            {/* Based on what we already have,create a subtract,multiply and divide button */}
            {/* Add a reset count to 0 button for me */}
            <button onClick={subtractButtonClick}>Subtract (-)</button>
            <button onClick={multiplyButtonClick}>Multiply (*)</button>
            <button onClick={divideButtonClick}>Divide (/)</button>
            <button onClick={resetButtonClick}>Reset to 0</button>
        </div>
    )
}