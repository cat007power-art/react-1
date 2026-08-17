// Імпорт useEffect з React — хук для виконання побічних ефектів (напр., завантаження даних)
import { useEffect } from "react";
// Імпортуємо кастомні хуки useAppDispatch та useAppSelector, які типізовані під  Redux store
import { useAppDispatch, useAppSelector } from "../redux/store.ts";
// Імпортуємо набір екшенів для роботи з коментарями зі slice
import { commentActions } from "../redux/slices/CommentSlice.ts";


// Оголошуємо компонент CommentsPage
export const CommentsPage = () => {
    // Отримуємо dispatch  функцію для відправки екшенів у Redux
    const dispatch = useAppDispatch();
    // Використовуємо useAppSelector, щоб дістати масив коментарів зі стору
    // state.commentStoreSlice.comments — це шлях до  масиву у Redux
    const comments = useAppSelector((state) => state.commentStoreSlice.comments);


    // Використовуємо useEffect, щоб при першому рендері перевірити, яущо масив коментарів порожній — викликаємо завантаження
    useEffect(() => {
        if (!comments.length) {
            dispatch(commentActions.loadComments());
        }
        // залежності: якщо зміниться dispatch або довжина масиву, ефект виконається знову
    }, [dispatch, comments.length]);


    // JSX — розмітка сторінки
    return (
        <div>
            <h2>Comments</h2>
            {comments.length === 0 ? (
                <p>Loading comments...</p>
            ) : (
                <ul>
                    {comments.slice(0, 20).map((c) => ( // 👈 щоб не вантажити всі 500 одразу
                        <li key={c.id}>
                            <strong>{c.name}</strong> ({c.email})
                            <p>{c.body}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
