import {Link} from "react-router-dom";

export const Menu: React.FC = () => (
    <nav>
        <ul>
            <li><Link to="/users">Users</Link></li>
            <li><Link to="/posts">Posts</Link></li>
        </ul>
    </nav>
);
