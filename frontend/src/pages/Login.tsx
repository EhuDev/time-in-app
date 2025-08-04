import axios from 'axios';
import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';


export default function LoginPage() {
    const { login } = useContext(AuthContext);
    const [employeeId, setEmployeeId] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();


    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', {
                employeeId,
                password
            });
            const { employee, token } = res.data;
            console.log("Login response:", res.data);
            login(employee, token);
            alert('Login successful!');
            navigate('/dashboard');

        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                alert(err.response?.data?.message || 'Login failed');
            } else {
                alert('Login failed');
            }
        }
    };

    return (
        <form onSubmit={handleLogin} className="p-4">
            <input
                type="text"
                placeholder="Employee ID"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="block p-2 mb-2 border"
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block p-2 mb-2 border"
            />
            <button type="submit" className="p-2 text-white bg-blue-600">Login</button>
        </form>
    );
}
