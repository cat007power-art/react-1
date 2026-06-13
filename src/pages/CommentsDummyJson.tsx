import {useEffect, useState} from "react";

interface Comment {
    id: number;
    body: string;
    userId: number;
    postId: number;
}

export const CommentsDummyJson: React.FC = () => {
    const [comments, setComments] = useState<Comment[]>([]);

    useEffect(() => {
        fetch("https://dummyjson.com/comments")
            .then(res => res.json())
            .then(data => setComments(data.comments));
    }, []);

    return (
        <div>
            <h2>Comments from DummyJson</h2>
            <ul>
                {comments.map(c => (
                    <li key={c.id}>
                        <p>{c.body}</p>
                        <small>User {c.userId}, Post {c.postId}</small>
                    </li>
                ))}
            </ul>
        </div>
    );
};
