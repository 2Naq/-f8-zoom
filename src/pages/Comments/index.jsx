import { SupperManLoading } from "@/components/loading";
import SpanLoading from "@/components/loading/spanLoading";
import { Heart, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function Comments() {
    const formRef = useRef(null);
    const [likes, setLikes] = useState({});
    const [comments, setComments] = useState("");
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        name: "",
        email: "",
        body: "",
        postId: 1
    });

    // call api
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/comments?postId=1")
            .then((res) => res.json())
            .then((data) => {
                setComments(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Lỗi fetch:", err);
                setLoading(false);
            });
    }, []);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, email, body, postId } = form;

        // Validate form empty
        if (!name.trim() || !email.trim() || !body.trim()) {
            alert("Vui lòng nhập đầy đủ Name, Email và Comment.");
            return;
        }

        // add new id
        const maxId = comments.reduce((acc, data) => Math.max(acc, data.id), 0);

        const newComment = {
            id: maxId + 1,
            name: name.trim(),
            email: email.trim(),
            body: body.trim(),
            postId: Number(postId) || 1
        };
        setComments((prev) => [newComment, ...prev]);
        setForm({ name: "", email: "", body: "", postId: 1 });
    };

    //handle area
    const scrollToForm = () => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const handleToggleLike = (id) => {
        setLikes((prev) => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    return (
        <div className="mx-auto max-w-2xl">
            <h2 className="mb-4 text-xl font-bold">Danh sách Comments</h2>

            {/* List comments */}
            {loading ? (
                <div className="block space-x-1">
                    <SpanLoading /> <p>Đang tải dữ liệu...</p>{" "}
                </div>
            ) : (
                <ul className="mt-10 space-y-4">
                    {comments.map((cmt) => (
                        <li
                            key={cmt.id}
                            className="p-2">
                            <div className="flex flex-row items-center gap-2 pb-2">
                                <img
                                    className="size-12 rounded-full"
                                    src={`https://ui-avatars.com/api/?name=${cmt.name}&background=random`}
                                    alt="avatar"
                                />
                                <div className="flex flex-col">
                                    <p className="text-base font-semibold">{cmt.name}</p>

                                    <p className="text-xs opacity-60">{cmt.email}</p>
                                    <p className="text-xs opacity-60">Vừa xong</p>
                                </div>
                            </div>

                            <p>{cmt.body}</p>

                            <div className="mt-2 flex flex-row items-center gap-1">
                                <button
                                    onClick={() => handleToggleLike(cmt.id)}
                                    className="flex w-24 cursor-pointer items-center justify-center gap-2 rounded py-2 text-sm font-semibold text-white transition-all hover:bg-gray-50/25">
                                    <Heart
                                        fill={likes[cmt.id] ? "red" : "none"}
                                        className={likes[cmt.id] ? "text-red-700" : ""}
                                    />{" "}
                                    <p>Thích</p>
                                </button>
                                <button
                                    className="flex w-24 cursor-pointer items-center justify-center gap-2 rounded py-2 text-sm font-semibold text-white transition-all hover:bg-gray-50/25"
                                    onClick={scrollToForm}>
                                    <MessageCircle /> <p>Trả lời</p>
                                </button>
                            </div>
                            <hr className="my-7 border border-[#ffffff26]"></hr>
                        </li>
                    ))}
                </ul>
            )}

            {/* Form comment */}
            <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="mb-6 space-y-2 rounded-lg p-4">
                <div className="mt-2">
                    <label className="mb-1 block text-sm font-medium">Bình luận</label>
                    <textarea
                        name="body"
                        value={form.body}
                        onChange={handleChange}
                        rows="4"
                        className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:ring-2"
                        placeholder="Nội dung bình luận..."
                    />
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium">Tên</label>
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:ring-2"
                            placeholder="Nhập tên của bạn"
                        />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium">Email</label>
                        <input
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:ring-2"
                            placeholder="you@example.com"
                        />
                    </div>
                </div>

                <div className="sr-only mt-3">
                    <label className="mb-1 block text-sm font-medium">Post ID</label>
                    <input
                        name="postId"
                        type="number"
                        min="1"
                        value={form.postId}
                        onChange={handleChange}
                        className="w-32 rounded border border-gray-300 px-3 py-2 outline-none focus:ring-2"
                    />
                </div>

                <div className="mt-4 flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={() =>
                            setForm({
                                name: "",
                                email: "",
                                body: "",
                                postId: 1
                            })
                        }
                        className="min-w-[100px] rounded px-4 py-2 font-semibold transition-all hover:bg-gray-200 hover:text-black">
                        Xóa
                    </button>
                    <button
                        type="submit"
                        className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:opacity-90">
                        Bình luận
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Comments;
