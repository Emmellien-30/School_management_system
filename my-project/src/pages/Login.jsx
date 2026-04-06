import { useState } from 'react';
import axios from 'axios';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', {
                email,
                password
            });

            localStorage.setItem('token', res.data.token);
            localStorage.setItem('role', res.data.user.role);
            localStorage.setItem('name', res.data.user.first_name);

            // redirect based on role
            if (res.data.user.role === 'teacher') {
                window.location.href = '/teacher';
            } else if (res.data.user.role === 'student') {
                window.location.href = '/student';
            }else if (res.data.user.role === 'admin') {
                window.location.href = '/admin';
            }
             else {
                window.location.href = '/login';
            }

        } catch (err) {
            alert(err.response?.data?.message || 'Error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-200 px-4">
          
            
            <form 
                onSubmit={handleLogin} 
                className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg"
            >
                <h2 className="text-2xl font-bold text-center mb-6">
                    Login
                </h2>

                {/* Email */}
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                {/* Password */}
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                {/* Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white p-3 rounded flex items-center justify-center"
                >
                    {loading ? (
                        <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        'Login'
                    )}
                </button>

                {/* Navigation */}
                <p className="text-center mt-4 text-sm">
                    Don’t have an account?{' '}
                    <a href="/register" className="text-blue-600 font-semibold">
                        Register
                    </a>
                </p>
            </form>
        </div>
    );
}