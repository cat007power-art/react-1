// Імпорт useEffect з React — хук для побічних ефектів
import { useEffect } from "react";
// Імпортуємо кастомні хуки useAppDispatch та useAppSelector,які типізовані під Redux store
import { useAppDispatch, useAppSelector } from "../redux/store.ts";
// Імпортуємо набір екшенів для роботи з юзерами
import { userActions } from "../redux/slices/UserSlice.ts";
// Імпортуємо набір екшенів для роботи з постами
import { postActions } from "../redux/slices/PostSlice.ts";
// Імпортуємо набір екшенів для роботи з коментарями
import { commentActions } from "../redux/slices/CommentSlice.ts";

// Оголошуємо  компонент ComplexPage
export const ComplexPage = () => {
    // Отримуємо dispatch функцію для відправки екшенів у Redux
    const dispatch = useAppDispatch();
    // Використовуємо useAppSelector, щоб дістати дані зі стору: comments, users, posts
    const {
        commentStoreSlice: { comments },
        userStoreSlice: { users },
        postStoreSlice: { posts },
    } = useAppSelector((state) => state);

    // Використовуємо useEffect, щоб при першому рендері перевірити якщо масиви порожні — викликаємо завантаження даних
    useEffect(() => {
        if (!users.length) {
            dispatch(userActions.loadUsers()); // завантажуємо юзерів
        }
        if (!posts.length) {
            dispatch(postActions.loadPosts()); // завантажуємо пости
        }
        if (!comments.length) {
            dispatch(commentActions.loadComments()); // завантажуємо коментарі
        }
        // залежності: якщо зміниться dispatch або довжина масивів, ефект виконається знову
    }, [dispatch, users.length, posts.length, comments.length]);

    // JSX — розмітка сторінки
    return (
        <div>
            <h2>Complex Page</h2>

            {users.length > 0 ? (
                <section>
                    <h3>User</h3>
                    <p>
                        {users[0].name} – {users[0].email}
                    </p>
                </section>
            ) : (
                <p>Loading users...</p>
            )}

            {posts.length > 0 ? (
                <section>
                    <h3>Posts</h3>
                    {posts.map((p) => (
                        <div key={p.id} style={{ marginBottom: "20px" }}>
                            <strong>{p.title}</strong>
                            <p>{p.body}</p>

                            <h4>Comments:</h4>
                            {comments
                                .filter((c) => c.postId === p.id)
                                .map((c) => (
                                    <p key={c.id}>– {c.body}</p>
                                ))}
                        </div>
                    ))}
                </section>
            ) : (
                <p>Loading posts...</p>
            )}
        </div>
    );
};
