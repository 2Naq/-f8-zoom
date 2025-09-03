import Button from "@/components/button";
import { NotebookText, Plus } from "lucide-react";
import { useState } from "react";

function Stats({ todos }) {
    const total = todos.length;
    const done = todos.filter((item) => item.completed).length;
    const remaining = total - done;
    return (
        <div className="flex w-full justify-between divide-x-2 rounded-2xl bg-white/5 py-5 shadow">
            <div className="flex flex-1 flex-col items-center">
                <span className="text-base font-semibold text-gray-400">Task</span>
                <p className="text-4xl font-bold">{total}</p>
            </div>
            <div className="flex flex-1 flex-col items-center">
                <span className="text-base font-semibold text-gray-400">Completed</span>
                <p className="text-4xl font-bold text-green-500">{done}</p>
            </div>
            <div className="flex flex-1 flex-col items-center">
                <span className="text-base font-semibold text-gray-400">Remaining</span>
                <p className="text-4xl font-bold text-orange-500">{remaining}</p>
            </div>
        </div>
    );
}
function Todo() {
    const [text, setText] = useState("");
    const [todos, setTodos] = useState([]);

    const addTodo = (e) => {
        e.preventDefault();
        const value = text.trim();
        if (!value) return alert("Vui lòng nhập task!");
        setTodos((list) => [{ id: Date.now(), text: value, completed: false }, ...list]);
        setText("");
    };

    const handleToggle = (id) =>
        setTodos((listItem) =>
            listItem.map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item
            )
        );

    const remove = (id) => setTodos((list) => list.filter((item) => item.id !== id));

    const clearAll = () => setTodos([]);

    return (
        <>
            <div className="m-auto flex max-w-2xl flex-col items-center space-y-3 p-4">
                <h1 className="mb-3 text-5xl font-bold">Todo list</h1>
                <Stats todos={todos} />

                <form
                    className="flex w-full flex-col items-center gap-3"
                    onSubmit={addTodo}>
                    <div className="flex w-full flex-row items-center gap-3 overflow-hidden rounded-lg border py-2.5 pl-3">
                        <input
                            className="flex-1 focus:outline-none"
                            placeholder="Nhập task mới..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                        <Button
                            type="submit"
                            rounded="none"
                            className={"-my-8 py-3 pr-4 pl-2"}>
                            <div className="flex flex-row items-center gap-1">
                                <Plus className="size-5" />
                                <span>Thêm</span>
                            </div>
                        </Button>
                    </div>
                </form>

                <div className="h-[260px] w-full overflow-y-auto rounded-lg border p-5">
                    {todos.length === 0 ? (
                        <div className="flex h-full items-center justify-center">
                            <p className="text-gray-100/60">
                                Chưa có task nào. Hãy thêm task đầu tiên!
                            </p>
                        </div>
                    ) : (
                        <ul className="w-full">
                            {todos.map((todo) => {
                                return (
                                    <li
                                        key={todo.id}
                                        className="item">
                                        <div className="grid grid-cols-[1fr_24px] items-center gap-6">
                                            <label
                                                htmlFor={`cb-${todo.id}`}
                                                className="peer flex items-center gap-3 rounded-md px-2 py-3 hover:bg-white/5">
                                                <input
                                                    id={`cb-${todo.id}`}
                                                    type="checkbox"
                                                    checked={todo.completed}
                                                    onChange={() => handleToggle(todo.id)}
                                                    aria-label={`Đánh dấu hoàn thành: ${todo.text}`}
                                                    className="peer size-3.5 appearance-none rounded-sm border border-gray-600 accent-orange-500 checked:appearance-auto"
                                                />
                                                <span
                                                    className={
                                                        "text-base peer-checked:text-gray-400 peer-checked:line-through"
                                                    }>
                                                    {todo.text}
                                                </span>
                                            </label>
                                            <Button
                                                as="div"
                                                variant={"outline"}
                                                onClick={() => remove(todo.id)}
                                                aria-label={`Xóa ${todo.text}`}
                                                className="size-[26px] rounded-md border-none p-1 text-gray-300 peer-has-checked:hidden hover:bg-red-50 hover:text-red-700">
                                                <svg
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke-width="1.5"
                                                    stroke="currentColor">
                                                    <path
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        d="M6 18L18 6M6 6l12 12"></path>
                                                </svg>
                                            </Button>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
                {todos.length >= 2 && (
                    <div className="flex w-full flex-row gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            className="w-full"
                            onClick={clearAll}>
                            Xóa hết
                        </Button>
                    </div>
                )}
            </div>
        </>
    );
}

export default Todo;
