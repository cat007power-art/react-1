// Імпортуємо createRoot з react-dom/client
import { createRoot } from "react-dom/client";

// Імпортуємо глобальні стилі
import "./index.css";

// Імпортуємо Provider з react-redux
// Він робить Redux store доступним для всіх компонентів у додатку
import { Provider } from "react-redux";

// Імпортуємо RouterProvider з react-router-dom (відповідає за рендеринг маршрутизатора, який ми створили у routes.tsx)
import { RouterProvider } from "react-router-dom";

// Імпортуємо маршрути, які ми описали у routes.tsx
import { routes } from "./routes/router.tsx";

// Імпортуємо Redux store
import { store } from "./redux/store.ts";

// Створюємо корінь React і рендеримо додаток
createRoot(document.getElementById("root")!).render(
    // Обгортаємо все у Provider, щоб Redux store був доступний у всіх компонентах
    <Provider store={store}>
        {/* RouterProvider відповідає за навігацію між сторінками */}
        <RouterProvider router={routes} />
    </Provider>
);
