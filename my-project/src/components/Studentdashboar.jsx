
import {useEffect} from 'react';
export default function StudentDashboard(){
    useEffect(() => {
        const role = localStorage.getItem('role');

        if (role !== 'student') {
            window.location.href = '/login';
        }
    }, []);
return(
    <div className="grid grid-cols-3 bg-white">subjects</div>
)
}