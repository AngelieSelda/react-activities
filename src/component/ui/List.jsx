import { useState, useEffect } from "react";
import axios from "axios";

export default function List() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');
                setUsers(response.data); // save the data to state directly
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data.', error.message);
                setLoading(false);
            }
        };

        fetchUsers();
    }, []); // empty array mean this runs only once when the component mounts

    if (loading) return <p>Loading...</p>

    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}