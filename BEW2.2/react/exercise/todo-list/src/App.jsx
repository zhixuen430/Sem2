import { useEffect, useState } from 'react';
import AddTodoForm from './AddTodoForm';
import TodoList from './TodoList';


function App() {
  // const [state , setState] = useState(initialState)
  const [todos , setTodos] = useState([]);
  const [initialLoad, setInitialLoad] = useState(true)

const toggleIsCompleted = (clickedId) => {
    setTodos(todos.map((todo) => {
        return todo.id === clickedId ? {...todo, isCompleted: !todo.isCompleted} : todo
    }))
}

const toggleIsDeleted = (clickedId) => {
  setTodos(todos.filter((todo) => {
    return todo.id !== clickedId
  }))
}

  // Create one more useState variable named 'newTodo',the default value is an empty string
  // const [newTodo , setNewTodo] = useState(" ")

  // const addTodo = () => {
  //   const sampleNewTodo = {
  //     label: "Task 4",
  //     isCompleted: false,
  //   };
  //   setTodos([...todos, sampleNewTodo]);
  // };
// Step 7
  const addNewTodo = (newTodo) => {
    let newId
    if(todos.length == 0){
      newId = 101
    }else{
      newId = todos[todos.length - 1].id + 1
    }
    // console.log(todos)
    const newTodoWithId = {id: newId, ...newTodo}
    console.log(newTodoWithId)
    setTodos([...todos, newTodoWithId])
  }

  useEffect(() => {
    const savedTodos = localStorage.getItem("todos")
    const todosArray = JSON.parse(savedTodos)
    setTodos(todosArray)
  },[])

  useEffect(() => {
    if(initialLoad){
      setInitialLoad(false)
      return
    }
    localStorage.setItem("todos",JSON.stringify(todos))
  }, [todos])

 return (
  <div className='card rounded shadow-sm' style={{maxWidth: "500px", margin: "60px auto",}}>
    <div className="card-body">
      <h3 className="card-title mb-3">My Todo List</h3>
      < TodoList todoList={todos} toggleIsCompleted={toggleIsCompleted} toggleIsDeleted={toggleIsDeleted} />
      {/*          Step 5        Step 6*/}
      < AddTodoForm addNewTodo={addNewTodo} />
      {/* <button onClick={addTodo}>Add todo</button> */}
    </div>
  </div>
 );
}

export default App
