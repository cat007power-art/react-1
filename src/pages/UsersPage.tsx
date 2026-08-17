// Імпортуємо useEffect з React — хук для побічних ефектів
import { useEffect } from "react";

// Імпортуємо кастомні хуки useAppDispatch та useAppSelector, типізовані під Redux store
import { useAppDispatch, useAppSelector } from "../redux/store.ts";

// Імпортуємо набір екшенів для роботи з юзерами з UserSlice
import { userActions } from "../redux/slices/UserSlice.ts";

// Імпортуємо тип IUser, який описує структуру одного користувача
import type { IUser } from "../models/IUser.ts";

// Оголошуємо функціональний компонент UsersPage
export const UsersPage = () => {
    // Отримуємо dispatch — функцію для відправки екшенів у Redux
    const dispatch = useAppDispatch();

    // Використовуємо useAppSelector, щоб дістати масив юзерів зі стору
    const users = useAppSelector(state => state.userStoreSlice.users);

    // Використовуємо useEffect, щоб при першому рендері викликати завантаження юзерів
    useEffect(() => {
        dispatch(userActions.loadUsers()); // асинхронний thunk, який тягне юзерів з API
    }, [dispatch]);
    // 👆 тепер ESLint задоволений: dispatch додано у залежності

    // JSX — розмітка сторінки
    return (
        <>
            {/* Проходимо по масиву users і відображаємо кожного у <div> */}
            {users.map((user: IUser) => (
                <div key={user.id}>
                    {/* Виводимо ім’я користувача */}
                    {user.name}
                </div>
            ))}
        </>
    );
};
