import {useEffect, useState} from "react";

interface Post {
    id: number;
    title: string;
    body: string;
}

export const PostsPage: React.FC = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [page, setPage] = useState<number>(0);
    const limit = 10;

    useEffect(() => {
        fetch(`https://dummyjson.com/posts?limit=${limit}&skip=${page * limit}`)
            .then(res => res.json())
            .then(data => setPosts(data.posts));
    }, [page]);

    return (
        <div>
            <h2>Posts Page (DummyJson)</h2>
            <ul>
                {posts.map(p => (
                    <li key={p.id}>
                        <strong>{p.title}</strong>
                        <p>{p.body}</p>
                    </li>
                ))}
            </ul>

            <div style={{ marginTop: "1rem" }}>
                <button
                    onClick={() => setPage(prev => Math.max(prev - 1, 0))}
                    disabled={page === 0}
                >
                    ⬅ prev
                </button>
                <span style={{ margin: "0 1rem" }}>Сторінка {page + 1}</span>
                <button onClick={() => setPage(prev => prev + 1)}>next ➡</button>
            </div>
        </div>
    );
};
