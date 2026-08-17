// Імпортуємо тип IUser з файлу моделей
import type { IUser } from "../models/IUser.ts";

// Базовий URL для запитів до API JSONPlaceholder
const baseUrl = "https://jsonplaceholder.typicode.com";

// Створюємо сервіс для роботи з користувачами
const userService = {
    // Метод getAllUsers: асинхронна функція, яка повертає масив IUser
    getAllUsers: async (): Promise<IUser[]> => {
        // Виконуємо HTTP-запит на /users
        const users = await fetch(baseUrl + "/users").then((res) => res.json());
        // Для дебагу: виводимо отриманих користувачів у консоль
        console.log(users);
        // Повертаємо масив користувачів
        return users;
    },
};

// Універсальна функція getAll
export const getAll = async <T>(url: string): Promise<T> => {
    // Виконуємо HTTP-запит на базовий URL + переданий шлях
    const response = await fetch(baseUrl + url);
    // Повертаємо результат у форматі JSON
    return response.json();
};

// Створюємо сервіс для роботи з постами
const postService = {
    // Метод getAllPosts: викликає універсальну функцію getAll для /posts
    getAllPosts: async () => getAll("/posts"),
};

// Створюємо сервіс для роботи з коментарями
const commentService = {
    // Метод getAllComments: викликає універсальну функцію getAll для /comments
    getAllComments: async () => getAll("/comments"),
};

// Експортуємо всі сервіси, щоб їх можна було імпортувати у Redux slices
export { userService, postService, commentService };

