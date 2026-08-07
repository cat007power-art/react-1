import { UserList } from "./UserList";
import { UserDetails } from "./UserDetails";

export const UsersPage = () => {
    return (
        <section>
            <h2>Users</h2>
            <UserList />
            <UserDetails />
        </section>
    );
};

