import {useEffect, useState} from "react";

interface User {
    id: number;
    name: string;
    email: string;
}

export const UsersJsonPlaceholder: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(data => setUsers(data));
    }, []);

    return (
        <div>
            <h2>Users from JsonPlaceholder</h2>
            <ul>
                {users.map(u => (
                    <li key={u.id}>{u.name} – {u.email}</li>
                ))}
            </ul>
        </div>
    );
};
