import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import TeacherDashboard from './pages/TeacherDashboard';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import AdminUsers from './pages/AdminUsers';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/teacher" element={<TeacherDashboard />} />
                 <Route path="/admin" element={<AdminDashboard />} />
                 <Route path='/student' element={<StudentDashboard/>}/>
                 <Route path='/admin/users' element={<AdminUsers/>}/>
            </Routes>
        </BrowserRouter>
    );
}