// Імпорто тип IPost з файлу моделей
import type { IPost } from "../../models/IPost.ts";

// Імпортуємо функції з Redux Toolkit для створення slice та асинхронних thunk
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Імпортуємо тип PayloadAction, щоб типізувати action у reducer
import type { PayloadAction } from "@reduxjs/toolkit";

// Імпортуємо власний сервіс для роботи з API

import { getAll } from "../../services/api.service.ts";

// Тип для нашого шматка стору (slice)
type PostSliceType = {
    posts: IPost[];
};

// Початковий стан slice: масив постів порожній
const initialPostSliceState: PostSliceType = { posts: [] };

// Створюємо асинхронний thunk для завантаження постів
// createAsyncThunk генерує pending/fulfilled/rejected стани
const loadPosts = createAsyncThunk(
    "loadPosts", // унікальне ім’я для цього thunk
    async (_, thunkAPI) => {
        // Викликаємо наш API-сервіс, щоб отримати всі пости
        const posts = await getAll<IPost[]>("/posts");

        // Для дебагу: виводимо отримані пости у консоль
        console.log(posts);

        // Повертаємо результат через fulfillWithValue, щоб він потрапив у action.payload у reducer
        return thunkAPI.fulfillWithValue(posts);
    }
);

// Створюємо slice для постів
// createSlice генерує reducer та actions
export const postSlice = createSlice({
    name: "postSlice", //ім’я slice
    initialState: initialPostSliceState, // 👈 початковий стан
    reducers: {},
    extraReducers: (builder) =>
        // Обробляємо fulfilled-стан нашого thunk
        builder.addCase(
            loadPosts.fulfilled,
            (state, action: PayloadAction<IPost[]>) => {
                // Коли пости успішно завантажені,записуємо їх у state.posts
                state.posts = action.payload;
            }
        ),
});

// Експортуємо об’єкт з actions
export const postActions = {
    ...postSlice.actions,
    loadPosts,
};
