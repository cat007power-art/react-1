import {useEffect, useState} from "react";

interface Post {
    id: number;
    title: string;
    body: string;
}

export const PostsJsonPlaceholder: React.FC = () => {
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(res => res.json())
            .then(data => setPosts(data));
    }, []);

    return (
        <div>
            <h2>Posts from JsonPlaceholder</h2>
            <ul>
                {posts.map(p => (
                    <li key={p.id}>
                        <strong>{p.title}</strong>
                        <p>{p.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};
