import {useEffect, useState} from "react";

interface Comment {
    id: number;
    name: string;
    email: string;
    body: string;
}

export const CommentsJsonPlaceholder: React.FC = () => {
    const [comments, setComments] = useState<Comment[]>([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/comments")
            .then(res => res.json())
            .then(data => setComments(data));
    }, []);

    return (
        <div>
            <h2>Comments from JsonPlaceholder</h2>
            <ul>
                {comments.map(c => (
                    <li key={c.id}>
                        <strong>{c.name}</strong> ({c.email})
                        <p>{c.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};
