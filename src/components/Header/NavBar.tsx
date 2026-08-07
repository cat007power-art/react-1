import { Link } from "react-router-dom";
import { SwitchTheme } from "./SwitchTheme";

export const NavBar = () => (
    <nav>
        <ul>
            <li><Link to="/">Cars</Link></li>
            <li><Link to="/users">Users</Link></li>
        </ul>
        <SwitchTheme />
    </nav>
);
