import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">Welcome, {user?.fullName}!</h1>
            <p className="mt-2 text-gray-600">This is your dashboard.</p>
            <button onClick={logout} className="text-red-500">Logout</button>

        </div>
    )
}

export default Dashboard