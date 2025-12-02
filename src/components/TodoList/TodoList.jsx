import TodoItem from "../TodoItem/TodoItem";

export default function TodoList({ todos, toggleTodo, deleteTodo }) {
    return (
        <ul className="todos">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    toggleTodo={toggleTodo}
                    deleteTodo={deleteTodo}
                />
            ))}
        </ul>
    );
}