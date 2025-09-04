import Button from "@/components/button";
import { useEffect, useState } from "react";

function Modal({ post, onClose }) {
    //lock scroll when modal mount
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    if (!post) return null;

    return (
        <div
            className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            onClick={onClose}>
            <div
                className="relative w-full max-w-lg rounded-lg bg-gray-50 p-6 text-gray-700 shadow-lg"
                onClick={(e) => e.stopPropagation()}>
                <h2 className="mb-4 text-xl font-bold">
                    {post.id}. {post.title}
                </h2>
                <p className="mb-6">{post.body}</p>
                <div className="flex justify-end">
                    <Button
                        onClick={onClose}
                        className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600">
                        Đóng
                    </Button>
                </div>
            </div>
        </div>
    );
}

function Products() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPost, setSelectedPost] = useState(null);

    useEffect(() => {
        async function fetchPosts() {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=12");
                const data = await res.json();
                setPosts(data);
            } catch (error) {
                console.error("Lỗi khi tải dữ liệu:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchPosts();
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-lg">Đang tải dữ liệu…</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8">
            <h1 className="mb-6 text-center text-2xl font-bold">Danh sách bài viết</h1>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => {
                    const title = post.title.charAt(0).toUpperCase() + post.title.slice(1);
                    const shortBody =
                        post.body.length > 100 ? post.body.slice(0, 100) + "…" : post.body;

                    return (
                        <div
                            key={post.id}
                            className="flex flex-col justify-between rounded-lg bg-gray-50 p-4 shadow">
                            <div>
                                <p className="text-sm text-gray-500">ID: {post.id}</p>
                                <h2 className="mb-2 text-lg font-semibold text-gray-700">
                                    {title}
                                </h2>
                                <p className="mb-4 text-sm text-gray-700">{shortBody}</p>
                            </div>
                            <Button
                                onClick={() => setSelectedPost(post)}
                                className="mt-auto">
                                Xem chi tiết
                            </Button>
                        </div>
                    );
                })}
            </div>

            {/* Modal hiển thị chi tiết */}
            {selectedPost && (
                <Modal
                    post={selectedPost}
                    onClose={() => setSelectedPost(null)}
                />
            )}
        </div>
    );
}

export default Products;
