// Імпорт компонента Link з бібліотеки react-router-dom
// Link використовуєм для навігації між сторінками без перезавантаження браузера

import { Link } from "react-router-dom";

// Оголошення  компонента Menu
// React.FC це React Functional Component без пропсів
export const Menu: React.FC = () => {

    // Компонент повертає JSX розмітку
    return (

        // <nav>  тег для навігації
        // додає inline-стилі
        <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>

            {/*/список лінків/*/}
            <ul style={{ display: "flex", gap: "15px", listStyle: "none", margin: 0 }}>

                {/*Атрибут to вказує шлях, на який буде перехід*/}
                <li><Link to="/users">Users</Link></li>
                <li><Link to="/posts">Posts</Link></li>
                <li><Link to="/comments">Comments</Link></li>
                <li><Link to="/complex">Complex</Link></li>
            </ul>
        </nav>
    );
};
