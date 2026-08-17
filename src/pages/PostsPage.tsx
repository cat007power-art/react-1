// Імпорт useEffect з React — хук для побічних ефектів
import { useEffect } from "react";

// Імпортуємо кастомні хуки useAppDispatch та useAppSelector,які типізовані під  Redux store
import { useAppDispatch, useAppSelector } from "../redux/store.ts";

// Імпортуємо набір екшенів для роботи з постами з PostSlice
import { postActions } from "../redux/slices/PostSlice.ts";

// Оголошуємо функціональний компонент PostsPage
export const PostsPage = () => {
    // Отримуємо dispatch — функцію для відправки екшенів у Redux
    const dispatch = useAppDispatch();

    // Використовуємо useAppSelector, щоб дістати масив постів зі стору
    const posts = useAppSelector((state) => state.postStoreSlice.posts);

    // Використовуємо useEffect, щоб при першому рендері викликати завантаження постів
    useEffect(() => {
        dispatch(postActions.loadPosts()); // асинхронний thunk, який тягне пости з API
        // залежності: ефект виконається тільки один раз при монтуванні компонента
    }, [dispatch]);


    // JSX — розмітка сторінки
    return (
        <div>
            <h2>Posts</h2>
            {/* Якщо постів немає — показує повідомлення */}
            {posts.length === 0 ? (
                <p>No posts yet...</p>
            ) : (
                // Якщо пости є — показує список <ul>
                <ul>
                    {posts.map((post) => (
                        // Кожен пост відображається як <li>
                        <li key={post.id}>
                            {/* Заголовок поста жирним */}
                            <strong>{post.title}</strong>
                            {/* Основний текст поста */}
                            <p>{post.body}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
