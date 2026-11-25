import TodoItem from "./TodoItem";

export default function TodoList({todoList, toggleIsCompleted, toggleIsDeleted }){

    return (
        <ul className="list-group">
            {todoList.map((task , index) => (
                <TodoItem key={index} {...task} toggleIsCompletedFromTodoItem={toggleIsCompleted} toggleDeletedFromTodoItem={toggleIsDeleted}/>
            ))}
        </ul>
    );
}