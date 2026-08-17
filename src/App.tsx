// Імпортуємо глобальні стилі з файлу App.css
import "./App.css";

// Імпортуємо Outlet з react-router-dom
// Outlet використовується для рендерингу дочірніх маршрутів (children) які ми описали у файлі routes.tsx
import { Outlet } from "react-router-dom";

// Імпортуємо компонент Menu
import { Menu } from "./components/Menu.tsx";

// Оголошуємо головний компонент App

function App() {
    return (
        <>
            {/* Відображаємо меню у верхній частині сторінки */}
            <Menu />
            {/* Outlet рендерить контент дочірнього маршруту (UsersPage, PostsPage, CommentsPage, ComplexPage) */}
            <Outlet />
        </>
    );
}

// Експортуємо компонент App як дефолтний
export default App;
