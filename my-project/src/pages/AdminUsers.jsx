import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      
      {/* Sidebar */}
      <AdminSidebar />

      {/* Right Side */}
      <div className="flex-1 flex flex-col">
        
        {/* Header */}
        <AdminHeader />

        {/* Content */}
        <div className="p-6 overflow-auto">
          <h1 className="text-2xl font-bold mb-6">All Users</h1>

          {loading ? (
            <p>Loading...</p>
          ) : users.length === 0 ? (
            <p>No users found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full bg-white shadow rounded-xl">
                
                <thead className="bg-gray-200">
                  <tr>
                    <th className="p-3 text-left">ID</th>
                    <th className="p-3 text-left">First Name</th>
                    <th className="p-3 text-left">Last Name</th>
                    <th className="p-3 text-left">Email</th>
                    <th className="p-3 text-left">Role</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr
                      key={user.user_id}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="p-3">{user.user_id}</td>
                      <td className="p-3">{user.first_name}</td>
                      <td className="p-3">{user.last_name}</td>
                      <td className="p-3">{user.email}</td>
                      <td className="p-3">
                        <span className="px-2 py-1 rounded bg-blue-100 text-blue-600 text-sm capitalize">
                          {user.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminUsers;