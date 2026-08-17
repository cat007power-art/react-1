// Імпортуємо тип IComment з файлу моделей (описує структуру одного коментаря (id, postId, name, email, body)
import type { IComment } from "../../models/IComment.ts";

// Імпортуємо функції з Redux Toolkit для створення slice та асинхронних thunk
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Імпортуємо тип PayloadAction, щоб типізувати action у reducer
import type { PayloadAction } from "@reduxjs/toolkit";

// Імпортуємо власний сервіс для роботи з API
// getAll робить HTTP-запит і повертає масив даних
import { getAll } from "../../services/api.service.ts";

// Тип для  шматка стору (slice)
type CommentSliceType = {
    comments: IComment[];
};

// Початковий стан slice: масив коментарів порожній
const initialCommentSliceState: CommentSliceType = { comments: [] };

// Створюємо асинхронний thunk для завантаження коментарів
// createAsyncThunk генерує pending/fulfilled/rejected стани
const loadComments = createAsyncThunk(
    "loadComments", //унікальне ім’я для цього thunk
    async (_, thunkAPI) => {
        // Викликаємо  API-сервіс, щоб отримати всі коментарі
        const comments = await getAll<IComment[]>("/comments");

        // Для дебагу: виводимо отримані коментарі у консоль
        console.log(comments);

        // Повертаємо результат через fulfillWithValue,щоб він потрапив у action.payload у reducer
        return thunkAPI.fulfillWithValue(comments);
    }
);

// Створюємо slice для коментарів
export const commentSlice = createSlice({
    name: "commentSlice", // ім’я slice
    initialState: initialCommentSliceState, // початковий стан
    reducers: {},
    extraReducers: (builder) =>
        // Обробляємо fulfilled-стан нашого thunk
        builder.addCase(
            loadComments.fulfilled,
            (state, action: PayloadAction<IComment[]>) => {
                // Коли коментарі успішно завантажені, записуємо їх у state.comments
                state.comments = action.payload;
            }
        ),
});

// Експортуємо об’єкт з actions
export const commentActions = {
    ...commentSlice.actions,
    loadComments,
};
