import "./Posts.css";
import {useEffect, useState} from "react";
import type {PostModel} from "../../models/PostModel";
import {loadPosts} from "../../service/api.service";

export const Posts: React.FC = () => {
    const [posts, setPosts] = useState<PostModel[]>([]);

    useEffect(() => {
        loadPosts().then(setPosts).catch(console.error);
    }, []);

    return (
        <div className="posts">
            <h2>Post list</h2>
            {posts.map(post => (
                <div key={post.id} className="post-card">
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                    <small>Author: {post.userId}</small>
                </div>
            ))}
        </div>
    );
};
