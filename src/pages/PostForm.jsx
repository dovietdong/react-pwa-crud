// src/pages/PostForm.jsx
import { useState } from "react";
import { createPost } from "../api/postApi";

export default function PostForm() {
    const [title, setTitle] = useState("");

    const onSubmit = async () => {
        await createPost({ title, body: "demo", userId: 1 });
        alert("Tạo thành công (fake)");
    };

    return (
        <div>
            <h2>New Post</h2>
            <input
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
            <button onClick={onSubmit}>Lưu</button>
        </div>
    );
}
