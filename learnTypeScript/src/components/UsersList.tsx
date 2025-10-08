import { useEffect, useState } from "react";

type User = {
    id: number;
    name: string;
    email: string;
}

const  UserList = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect( () => {
        const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            if (!response.ok) {
                throw new Error("حدث خطأ أثناء جلب البيانات");
            }
            const data = await response.json();
            setUsers(data);
        } catch (error) {
            setError((error as Error).message);
        }
        finally {
            setLoading(false);
        }
    };
    fetchUsers();
    }, []);

    if (loading) {
        return <p>جاري التحميل...</p>;
    }
    else if (error) {
        return <p style={{ color: "red" }}>خطأ: {error}</p>;
    }
    return (
        <>
        <h1 style={{ textAlign: "center" }}>قائمة المستخدمين</h1>
        <ul>
            {users.map((user) => (
                <li key={user.id}>name is : {user.name} and email is {user.email} </li>
            ))}
        </ul>
        </>
    );
}


export default UserList;