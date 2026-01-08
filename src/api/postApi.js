// src/api/postApi.js
const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

export const getPosts = () =>
    fetch(BASE_URL).then(res => res.json());

export const createPost = (data) =>
    fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    }).then(res => res.json());

export const deletePost = (id) =>
    fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
