import { useState } from "react";
import axios from "axios";

const Signup = () => {
    const [fullname, setFullname] = useState("");
    const [position, setPosition] = useState("");
    const [password, setPassword] = useState("");
    const [employeeId, setEmployeeId] = useState("");

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/auth/signup", {
                fullname,
                position,
                password,
            });

            setEmployeeId(res.data.employeeId);
            alert(`Account created. Your Employee ID is ${res.data.employeeId}`);
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                alert("Signup failed: " + err.response?.data?.message);
            } else {
                alert("Signup failed: An unexpected error occurred.");
            }
        }
    };

    return (
        <div className="max-w-md p-6 mx-auto">
            <h1 className="mb-4 text-xl font-bold">Employee Signup</h1>
            <form onSubmit={handleSignup} className="flex flex-col gap-3">
                <input
                    type="text"
                    placeholder="Full Name"
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    className="p-2 border"
                />
                <input
                    type="text"
                    placeholder="Position"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    className="p-2 border"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="p-2 border"
                />
                <button type="submit" className="p-2 text-white bg-blue-600">
                    Create Account
                </button>
            </form>

            {employeeId && (
                <p className="mt-4 text-green-600">
                    Your Employee ID is: <strong>{employeeId}</strong>
                </p>
            )}
        </div>
    );
};

export default Signup;
