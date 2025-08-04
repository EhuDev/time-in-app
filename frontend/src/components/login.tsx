import { useState } from 'react';
import axios from 'axios';

export default function Login() {
    const [employeeId, setEmployeeId] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');


    const handleLogin = async () => {
        try {
            const res = await axios.post('http://localhost:5000/api/login', {
                employeeId,
                password,
            });

            setMessage('Welcome ' + res.data.employee.name);
            // store employee in context or state
        } catch (err) {
            console.error(err);
            setMessage('Invalid credentials');
        }
    };

    return (
        <div>
            <input placeholder="Employee ID" value={employeeId} onChange={e => setEmployeeId(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
            <p>{message}</p>
        </div>
    );
}
