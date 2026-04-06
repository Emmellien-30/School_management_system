import { useState } from 'react';
import axios from 'axios';

export default function Register() {
    const [form, setForm] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        role: 'student'
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post('http://localhost:5000/api/auth/register', form);
            alert('Registered successfully');
            window.location.href = '/login';
        } catch (err) {
            alert(err.response?.data?.message || 'Error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-100 to-green-200 px-4">
            
            <form 
                onSubmit={handleRegister} 
                className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg"
            >
                <h2 className="text-2xl font-bold text-center mb-6">
                    Register
                </h2>

                {/* First Name */}
                <input
                    name="first_name"
                    placeholder="First Name"
                    className="w-full p-3 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
                    onChange={handleChange}
                    required
                />

                {/* Last Name */}
                <input
                    name="last_name"
                    placeholder="Last Name"
                    className="w-full p-3 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
                    onChange={handleChange}
                    required
                />

                {/* Email */}
                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
                    onChange={handleChange}
                    required
                />

                {/* Password */}
                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
                    onChange={handleChange}
                    required
                />

                {/* Role */}
                <select
                    name="role"
                    className="w-full p-3 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"
                    onChange={handleChange}
                >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                </select>

                {/* Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-500 hover:bg-green-600 text-white p-3 rounded flex items-center justify-center"
                >
                    {loading ? (
                        <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        'Register'
                    )}
                </button>

                {/* Navigation */}
                <p className="text-center mt-4 text-sm">
                    Already have an account?{' '}
                    <a href="/login" className="text-green-600 font-semibold">
                        Login
                    </a>
                </p>
            </form>
        </div>
    );
}