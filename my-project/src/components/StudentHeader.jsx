import React from "react";

const StudentHeader = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="bg-white px-6 py-4 flex justify-between items-center shadow">
      
      <h1 className="text-xl font-semibold">
        Welcome, {user?.first_name}
      </h1>

      <div className="flex items-center gap-4">
        
        {/* Profile Circle */}
        <div className="w-10 h-10 bg-blue-500 text-white flex items-center justify-center rounded-full">
          {user?.first_name?.charAt(0)}
        </div>

        {/* Logout */}
        <button 
          onClick={handleLogout}
          className="text-red-500 font-medium"
        >
          Logout
        </button>

      </div>
    </div>
  );
};

export default StudentHeader;