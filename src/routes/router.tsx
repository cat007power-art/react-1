// Імпортуємо createBrowserRouter з react-router-dom для створення маршрутизатора, який працює у браузері
import { createBrowserRouter } from "react-router-dom";

// Імпортуємо головний компонент App, він буде кореневим елементом для всіх дочірніх маршрутів
import App from "../App.tsx";

// Імпортуємо сторінку UsersPage
import { UsersPage } from "../pages/UsersPage.tsx";

// Імпортуємо сторінку PostsPage
import { PostsPage } from "../pages/PostsPage.tsx";

// Імпортуємо сторінку CommentsPage
import { CommentsPage } from "../pages/CommentsPage.tsx";

// Імпортуємо сторінку ComplexPage
import { ComplexPage } from "../pages/ComplexPage.tsx";

// Створюємо маршрути для нашого додатку
// createBrowserRouter приймає масив об’єктів, які описують маршрути
export const routes = createBrowserRouter([
    {
        // Кореневий шлях "/"
        path: "/",
        // Головний компонент, який буде рендеритись
        element: <App />,
        // Дочірні маршрути
        children: [
            // Маршрут для сторінки UsersPage
            { path: "users", element: <UsersPage /> },
            // Маршрут для сторінки PostsPage
            { path: "posts", element: <PostsPage /> },
            // Маршрут для сторінки CommentsPage
            { path: "comments", element: <CommentsPage /> },
            // Маршрут для сторінки ComplexPage
            { path: "complex", element: <ComplexPage /> },
        ],
    },
]);
