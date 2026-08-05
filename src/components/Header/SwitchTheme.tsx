import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

export const SwitchTheme = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <button onClick={toggleTheme}>
            Switch to {theme === "light" ? "dark" : "light"} theme
        </button>
    );
};
