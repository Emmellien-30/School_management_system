import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
  BarChart3,
  LogOut,
} from "lucide-react";

export default function AdminSidebar() {
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const menu = [
    { name: "Dashboard", path: "/admin", icon: <LayoutDashboard size={18} /> },
    { name: "Users", path: "/admin/users", icon: <Users size={18} /> },
    { name: "Students", path: "/admin/students", icon: <GraduationCap size={18} /> },
    { name: "Teachers", path: "/admin/teachers", icon: <Users size={18} /> },
    { name: "Subjects", path: "/admin/subjects", icon: <BookOpen size={18} /> },
    { name: "Enrollments", path: "/admin/enrollments", icon: <ClipboardList size={18} /> },
    { name: "Results", path: "/admin/results", icon: <BarChart3 size={18} /> },
  ];

  return (
    <div className="h-screen w-64 bg-gray-900 text-white flex flex-col justify-between">

      {/* Top */}
      <div>
        <h2 className="text-2xl font-bold p-5 border-b border-gray-700">
          Admin Panel
        </h2>

        <ul className="p-4 space-y-2">
          {menu.map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-lg transition ${
                  location.pathname === item.path
                    ? "bg-blue-600"
                    : "hover:bg-gray-700"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Logout */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full bg-red-500 hover:bg-red-600 p-2 rounded-lg transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}