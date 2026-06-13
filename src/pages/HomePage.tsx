import {useEffect, useState} from "react";

interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
}

interface Cart {
    id: number;
    totalProducts: number;
    totalQuantity: number;
    total: number;
}

export const HomePage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
    const [carts, setCarts] = useState<Cart[]>([]);


    useEffect(() => {
        fetch("https://dummyjson.com/users")
            .then(res => res.json())
            .then(data => setUsers(data.users));
    }, []);


    useEffect(() => {
        if (selectedUserId !== null) {
            fetch(`https://dummyjson.com/carts/user/${selectedUserId}`)
                .then(res => res.json())
                .then(data => setCarts(data.carts));
        }
    }, [selectedUserId]);

    if (selectedUserId === null) {
        return (
            <div>
                <h2>Users</h2>
                <ul>
                    {users.map(u => (
                        <li key={u.id}>
                            <button onClick={() => setSelectedUserId(u.id)}>
                                {u.firstName} {u.lastName} – {u.email}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        );
    }


    return (
        <div>
            <h2>User Carts</h2>
            {carts.length === 0 ? (
                <p>No carts found for this user</p>
            ) : (
                <ul>
                    {carts.map(c => (
                        <li key={c.id}>
                            Cart #{c.id}: {c.totalProducts} products, {c.totalQuantity} items, total ${c.total}
                        </li>
                    ))}
                </ul>
            )}
            <button onClick={() => setSelectedUserId(null)}>⬅ Back to Users</button>
        </div>
    );
};
