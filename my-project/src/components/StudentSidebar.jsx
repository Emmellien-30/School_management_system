import React from "react";
import { Link } from "react-router-dom";

const StudentSidebar = () => {
  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col justify-between">

      <div>
        <h2 className="text-2xl font-bold p-6">Student Panel</h2>

        <nav className="flex flex-col gap-4 px-6">
          <Link to="/student">Dashboard</Link>
          <Link to="/student/subjects">My Subjects</Link>
          <Link to="/student/results">Results</Link>
          <Link to="/student/assignments">Assignments</Link>
          <Link to="/student/profile">Profile</Link>
        </nav>
      </div>

      {/* Bottom Logout */}
      <div className="p-6">
        <Link 
          to="/login"
          className="block bg-red-500 text-center py-2 rounded-lg"
        >
          Logout
        </Link>
      </div>

    </div>
  );
};

export default StudentSidebar;