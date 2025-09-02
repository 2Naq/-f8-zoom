import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);
    const status = count > 0 ? "Dương" : count < 0 ? "Âm" : "Bằng không";
    const colorNum = count > 0 ? "text-green-500" : count < 0 ? "text-red-500" : "text-gray-500";
    return (
        <div className="flex flex-col items-center justify-center p-4">
            <div className={`${colorNum} font-["Digital-7"] text-[156px] font-semibold`}>
                {count}
            </div>

            <div className={`muted`}>
                Trạng thái: <strong className={`${colorNum}`}>{status}</strong>
            </div>

            <div className="mt-4 flex flex-row gap-2">
                <button
                    className="rounded-lg border border-[#263043] bg-gray-600 px-3 py-2.5 text-white hover:bg-gray-600/70"
                    onClick={() => setCount((count) => count - 1)}>
                    Giảm (-1)
                </button>
                <button
                    className="rounded-lg border border-[#263043] bg-gray-600 px-3 py-2.5 text-white hover:bg-gray-600/70"
                    onClick={() => setCount(0)}>
                    Reset (0)
                </button>
                <button
                    className="rounded-lg border border-[#263043] bg-gray-600 px-3 py-2.5 text-white hover:bg-gray-600/70"
                    onClick={() => setCount((count) => count + 1)}>
                    Tăng (+1)
                </button>
            </div>
        </div>
    );
}
export default Counter;
