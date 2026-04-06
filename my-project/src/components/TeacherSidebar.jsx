export default function StudentSidebar() {

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = '/login';
    };

    return (
        <div className="h-screen w-64 bg-gray-900 text-white flex flex-col justify-between">

            {/* Top */}
            <div>
                <h2 className="text-2xl font-bold p-4 border-b border-gray-700">
                    Teacher Panel
                </h2>

                <ul className="p-4 space-y-3">
                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Dashboard</li>
                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Courses</li>
                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Students</li>
                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Subjects</li>
                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Results</li>
                </ul>
            </div>

            {/* Bottom Logout */}
            <div className="p-4 border-t border-gray-700">
                <button
                    onClick={handleLogout}
                    className="w-full bg-red-500 hover:bg-red-600 p-2 rounded"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}