// src/pages/PostList.jsx
import { useEffect, useState } from "react";
import { getPosts, deletePost } from "../api/postApi";

export default function PostList() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        getPosts().then(setPosts);
    }, []);

    const onDelete = async (id) => {
        await deletePost(id);
        setPosts(posts.filter(p => p.id !== id));
    };

    return (
        <div>
            <h2>Post List</h2>
            {posts.slice(0, 10).map(p => (
                <div key={p.id}>
                    <b>{p.title}</b>
                    <button onClick={() => onDelete(p.id)}>Xóa</button>
                </div>
            ))}
        </div>
    );
}
