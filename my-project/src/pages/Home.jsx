export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            <h1 className="text-3xl font-bold mb-4">Welcome</h1>

            <p className="mb-6">This is Home Page</p>

            <div className="space-x-4">
                <a href="/login" className="bg-blue-500 text-white px-4 py-2 rounded">
                    Login
                </a>

                <a href="/register" className="bg-green-500 text-white px-4 py-2 rounded">
                    Register
                </a>
            </div>
        </div>
    );
}