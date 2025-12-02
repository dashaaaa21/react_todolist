export default function TodoItem({ todo, toggleTodo, deleteTodo }) {
    return (
        <li
            className={todo.done ? "checked" : ""}
            onClick={() => toggleTodo(todo.id)}
        >
<span>
<i
    className="fas fa-trash-alt"
    onClick={(e) => {
        e.stopPropagation();
        deleteTodo(todo.id);
    }}
></i>
</span>
            {todo.text}
        </li>
    );
}