import React, { useEffect, useState } from "react";
import API from "../api"; 



const UsersList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/admin/users").then(res => setUsers(res.data));
  }, []);

  const deleteUser = (id) => {
    if (window.confirm("Delete this user?")) {
      API.delete(`/admin/user/${id}`).then(() =>
        setUsers(users.filter(u => u.id !== id))
      );
    }
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">Users List</h2>

      <table className="w-full border border-gray-700">
        <thead>
          <tr className="bg-[#111]">
            <th className="p-3">Name</th>
            <th>Email</th>
            <th>Username</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user.id} className="text-center border-t border-gray-700">
              <td className="p-3">{user.name}</td>
              <td>{user.email}</td>
              <td>{user.username}</td>
              <td>{user.role}</td>
              <td>
                <button
                  onClick={() => deleteUser(user.id)}
                  className="bg-red-600 px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default UsersList;
