import { useEffect } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import StudentHeader from '../components/StudentHeader';


export default function StudentDashboard() {

    useEffect(() => {
        const role = localStorage.getItem('role');

        if (role !== 'student') {
            window.location.href = '/login';
        }
    }, []);

    return (
        <div className="flex">
            <StudentSidebar />
            <div className='flex-1 bg-gray-100 min-h-screen'>
            <StudentHeader />
           
             <div className="p-6">
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
              

                 
                        <div className="bg-white p-5 rounded-xl shadow">
                            <h3 className="text-gray-500">Subject</h3>
                            <p className="text-2xl font-bold">300</p>
                        </div>
                            
                       <div className="bg-white p-5 rounded-xl shadow">
                            <h3 className="text-gray-500">Assignment</h3>
                            <p className="text-2xl font-bold">300</p>
                        </div>
                        <div className="bg-white p-5 rounded-xl shadow">
                            <h3 className="text-gray-500">Message</h3>
                            <p className="text-2xl font-bold">300</p>
                        </div>
                        <div className="bg-white p-5 rounded-xl shadow">
                            <h3 className="text-gray-500">Notification</h3>
                            <p className="text-2xl font-bold">300</p>
                        </div>
             </div>
             </div>
             </div>


</div>
    );}