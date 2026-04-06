import { useEffect, useState } from 'react';

export default function StudentHeader() {
    const [name, setName] = useState('');

    useEffect(() => {
        const userName = localStorage.getItem('name');
        setName(userName || 'Student')
    }, []);

    return (
        <div className="bg-white shadow px-6 py-4 flex justify-between items-center">

            {/* Welcome */}
            <h2 className="text-xl font-semibold">
                Welcome, {name} 👋
            </h2>

            {/* Profile Circle */}
            <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                {name.charAt(0).toUpperCase()}
            </div>
        </div>
    );
}