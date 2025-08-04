import { useState } from 'react'
import axios from 'axios'

const TimeInForm = () => {
    const [employeeId, setEmployeeId] = useState<string>('')
    const [message, setMessage] = useState<string>('')

    const handleTimeIn = () => {
        if (!navigator.geolocation) {
            setMessage('Geolocation not supported')
            return
        }

        navigator.geolocation.getCurrentPosition(
            async (pos) => {
                const { latitude, longitude } = pos.coords
                try {
                    const res = await axios.post('http://localhost:5000/api/timein', {
                        employeeId,
                        latitude,
                        longitude,
                    })
                    setMessage(res.data.message)
                } catch (error) {
                    console.error(error);
                    setMessage('Error sending time-in')
                }
            },
            () => {
                setMessage('Location permission denied')
            }
        )
    }

    return (
        <div className="max-w-md p-6 mx-auto">
            <h1 className="mb-4 text-2xl font-bold">Employee Time-In</h1>
            <input
                type="text"
                placeholder="Enter Employee ID"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="w-full p-2 mb-4 border"
            />
            <button
                onClick={handleTimeIn}
                className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
            >
                Time In
            </button>
            {message && <p className="mt-4">{message}</p>}
        </div>
    )
}

export default TimeInForm
