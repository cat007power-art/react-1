import {useEffect, useState} from "react";

interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
}

export const UsersPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        fetch("https://dummyjson.com/users")
            .then(res => res.json())
            .then(data => setUsers(data.users));
    }, []);

    return (
        <div>
            <h2>Users Page</h2>
            <ul>
                {users.map(u => (
                    <li key={u.id}>
                        {u.firstName} {u.lastName} – {u.email}
                    </li>
                ))}
            </ul>
        </div>
    );
};
