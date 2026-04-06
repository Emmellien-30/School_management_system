import { useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import AdminHeader from '../components/AdminHeader';


export default function AdminDashboard() {

    useEffect(() => {
        const role = localStorage.getItem('role');

        if (role !== 'admin') {
            window.location.href = '/login';
        }
    }, []);

    return (
        <div className="flex">

            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Content */}
            <div className="flex-1 bg-gray-100 min-h-screen">

                {/* Header */}
                <AdminHeader />

                {/* Dashboard Content */}
                <div className="p-6">

                    {/* Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                        <div className="bg-white p-5 rounded-xl shadow">
                            <h3 className="text-gray-500">All Students</h3>
                            <p className="text-2xl font-bold">120</p>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow">
                            <h3 className="text-gray-500">Total Teachers</h3>
                            <p className="text-2xl font-bold">25</p>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow">
                            <h3 className="text-gray-500">System Users</h3>
                            <p className="text-2xl font-bold">145</p>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow">
                            <h3 className="text-gray-500">Results Recorded</h3>
                            <p className="text-2xl font-bold">300</p>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow">
                            <h3 className="text-gray-500">Enrollments</h3>
                            <p className="text-2xl font-bold">200</p>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow">
                            <h3 className="text-gray-500">Total Subjects</h3>
                            <p className="text-2xl font-bold">15</p>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}