import {useEffect, useState} from "react";

interface Post {
    id: number;
    title: string;
    body: string;
}

export const PostsDummyJson: React.FC = () => {
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        fetch("https://dummyjson.com/posts")
            .then(res => res.json())
            .then(data => setPosts(data.posts));
    }, []);

    return (
        <div>
            <h2>Posts from DummyJson</h2>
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
