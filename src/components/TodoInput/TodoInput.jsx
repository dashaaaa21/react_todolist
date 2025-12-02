import { useState } from "react";

export default function TodoInput({ visible, addTodo }) {
    const [value, setValue] = useState("");

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && value.trim()) {
            addTodo(value.trim());
            setValue("");
        }
    };

    return (
        visible && (
            <input
                type="text"
                className="lists"
                placeholder="Add New Todo"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
            />
        )
    );
}
