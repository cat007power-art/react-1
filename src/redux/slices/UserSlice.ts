// Імпорт тип IUser з файлу моделей
import type { IUser } from "../../models/IUser.ts";

// Імпортуємо функції з Redux Toolkit для створення slice та асинхронних thunk
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Імпортуємо тип PayloadAction, щоб типізувати action у reducer
import type { PayloadAction } from "@reduxjs/toolkit";

// Імпортуємо власний сервіс для роботи з API
import { getAll } from "../../services/api.service.ts";

// Тип для шматка стору (slice)
type UserSliceType = {
    users: IUser[];
};

// Початковий стан slice: масив користувачів порожній
const initialUserSliceState: UserSliceType = { users: [] };

// Створюємо асинхронний thunk для завантаження користувачів
const loadUsers = createAsyncThunk(
    "loadUsers", //унікальне ім’я для цього thunk
    async (_, thunkAPI) => {
        // Викликаємо наш API-сервіс, щоб отримати всіх користувачів
        const users = await getAll<IUser[]>("/users");

        // Повертаємо результат через fulfillWithValue,щоб він потрапив у action.payload у reducer
        return thunkAPI.fulfillWithValue(users);
    }
);

// Створюємо slice для користувачів
// createSlice генерує reducer та actions
export const userSlice = createSlice({
    name: "userSlice", // ім’я slice
    initialState: initialUserSliceState, //початковий стан
    reducers: {},
    extraReducers: (builder) =>
        // Обробляємо fulfilled-стан нашого thunk
        builder.addCase(
            loadUsers.fulfilled,
            (state, action: PayloadAction<IUser[]>) => {
                // Коли користувачі успішно завантажені,записуємо їх у state.users
                state.users = action.payload;
            }
        ),
});

// Експортуємо об’єкт з actions
export const userActions = {
    ...userSlice.actions,
    loadUsers,
};
