import axios from "axios";
import { useEffect, useState } from "react";
import { getCookie, server_url } from "../../Utils/Script";
import { toast, ToastContainer } from "react-toastify";
 

function ManageUsers() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        FetchAllUsers();
    }, []);

    async function FetchAllUsers() {
        try {
            const token = getCookie("userToken");
            const response = await axios.get(`${server_url}/fetch-all-users`, {
                headers: { Authorization: `Bearer ${token}` },
                withCredentials: true,
            });

            const { error, message, record } = response.data;

            if (error) {
                toast.error(message);
            } else {
                setUsers(record || []);
            }
        } catch (err) {
            toast.error("Failed to fetch users");
            console.error(err);
        }
    }

    return (
        <div className="container py-5">
            <ToastContainer />
            <h1>All Users</h1>
            <hr />
            <table className="table">
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>Full Name</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {users.length > 0 ? (
                        users.map((x, index) => (
                            <tr key={x.id}>
                                <td>{index + 1}</td>
                                <td>{x.fullname}</td>
                                <td>{x.email}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3">No users found.</td>
                        </tr>
                    )}
                </tbody>
            </table>

        </div>
    );
}

export default ManageUsers;
 