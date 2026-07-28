import {useEffect, useState} from "react";

interface Comment {
    id: number;
    body: string;
    userId: number;
    postId: number;
}

export const CommentsPage: React.FC = () => {
    const [comments, setComments] = useState<Comment[]>([]);
    const [page, setPage] = useState<number>(0);
    const limit = 10;

    useEffect(() => {
        fetch(`https://dummyjson.com/comments?limit=${limit}&skip=${page * limit}`)
            .then(res => res.json())
            .then(data => setComments(data.comments));
    }, [page]);

    return (
        <div>
            <h2>Comments Page (DummyJson)</h2>
            <ul>
                {comments.map(c => (
                    <li key={c.id}>
                        <p>{c.body}</p>
                        <small>User {c.userId}, Post {c.postId}</small>
                    </li>
                ))}
            </ul>

            <div style={{ marginTop: "1rem" }}>
                <button
                    onClick={() => setPage(prev => Math.max(prev - 1, 0))}
                    disabled={page === 0}
                >
                    ⬅ Назад
                </button>
                <span style={{ margin: "0 1rem" }}>Сторінка {page + 1}</span>
                <button onClick={() => setPage(prev => prev + 1)}>Вперед ➡</button>
            </div>
        </div>
    );
};
