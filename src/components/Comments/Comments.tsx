import "./Comments.css";
import {useEffect, useState} from "react";
import type {CommentModel} from "../../models/CommentModel";
import {loadComments} from "../../service/api.service";

export const Comments: React.FC = () => {
    const [comments, setComments] = useState<CommentModel[]>([]);

    useEffect(() => {
        loadComments().then(setComments).catch(console.error);
    }, []);

    return (
        <div className="comments">
            <h2>Comments list</h2>
            {comments.map(comment => (
                <div key={comment.id} className="comment-card">
                    <h3>{comment.name}</h3>
                    <p>{comment.body}</p>
                    <small>
                        Email: {comment.email} | Post ID: {comment.postId}
                    </small>
                </div>
            ))}
        </div>
    );
};
