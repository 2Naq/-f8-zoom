import { useState } from "react";

function Stats({ todos }) {
    const total = todos.length;
    const done = todos.filter((t) => t.completed).length;
    const left = total - done;
    return (
        <div className="muted">
            Tổng: {total} — Hoàn thành: {done} = Còn lại: {left}
        </div>
    );
}

function Todo() {
    let seq = 0;

    const [text, setText] = useState("");
    const [todos, setTodos] = useState([]);

    const addTodo = (e) => {
        e.preventDefault();
        const value = text.trim();
        if (!value) return;
        setTodos((list) => [{ id: ++seq, text: value, completed: false }, ...list]);
        setText("");
    };
    const toggle = (id) =>
        setTodos((list) => list.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
    const remove = (id) => setTodos((list) => list.filter((t) => t.id !== id));
    const clearAll = () => setTodos([]);

    return (
        <div className="m-auto flex h-[calc(100vh-56px)] max-w-2xl flex-col items-center p-4">
            <form
                className="flex flex-col items-center gap-3"
                onSubmit={addTodo}>
                <input
                    className="tw-input"
                    placeholder="Nhập task mới..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <div className="flex w-full flex-row gap-3">
                    <button
                        className="tw-button flex-1 hover:bg-blue-500"
                        type="submit">
                        Thêm
                    </button>
                    <button
                        className="tw-button flex-1 hover:bg-red-500"
                        type="button"
                        onClick={clearAll}>
                        Xóa hết
                    </button>
                </div>
            </form>

            <Stats todos={todos} />

            {todos.length === 0 ? (
                <p className="muted">Chưa có task nào. Hãy thêm task đầu tiên!</p>
            ) : (
                <ul className="tw-list w-full">
                    {todos.map((todo) => (
                        <li
                            key={todo.id}
                            className="item">
                            <div className="left">
                                <input
                                    id={`cb-${todo.id}`}
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => toggle(todo.id)}
                                    aria-label={`Đánh dấu hoàn thành: ${todo.text}`}
                                />
                                <label
                                    className={"text " + (todo.completed ? "done" : "")}
                                    htmlFor={`cb-${todo.id}`}>
                                    {todo.text}
                                </label>
                            </div>
                            <button
                                aria-label={`Xóa ${todo.text}`}
                                onClick={() => remove(todo.id)}>
                                Xóa
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Todo;
