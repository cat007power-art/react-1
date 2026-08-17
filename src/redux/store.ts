// Імпорт configureStore з Redux Toolkit
import { configureStore } from "@reduxjs/toolkit";

// Імпортуємо  slices для користувачів, постів і коментарів
import { userSlice } from "./slices/UserSlice.ts";
import { postSlice } from "./slices/PostSlice.ts";
import { commentSlice } from "./slices/CommentSlice.ts";

// Імпортуємо стандартні хуки з react-redux
import { useDispatch, useSelector } from "react-redux";

// Імпортуємо тип TypedUseSelectorHook для типізації useSelector
import type { TypedUseSelectorHook } from "react-redux";

// Створюємо Redux store
// У reducer підключаємо всі наші slices
export const store = configureStore({
    reducer: {
        // userStoreSlice відповідає за стан користувачів
        userStoreSlice: userSlice.reducer,
        // postStoreSlice відповідає за стан постів
        postStoreSlice: postSlice.reducer,
        // commentStoreSlice відповідає за стан коментарів
        commentStoreSlice: commentSlice.reducer,
    },
});

// Тип AppDispatch — це тип функції dispatch, яку ми отримуємо зі store
export type AppDispatch = typeof store.dispatch;

// Тип RootState — це тип усього стану Redux store
export type RootState = ReturnType<typeof store.getState>;

// Створюємо кастомний хук useAppDispatch, що  повертає типізований dispatch, щоб можна було викликати екшени без помилок
export const useAppDispatch: () => AppDispatch = useDispatch;

// Створюємо кастомний хук useAppSelector
// Він типізований як TypedUseSelectorHook<RootState>, щоб TypeScript знав структуру нашого store
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

