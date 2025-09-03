import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminUserPage.css';

const AdminUserPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Replace with your backend API
    axios.get('http://localhost:5500/api/users')
      .then(res => setUsers(res.data))
      .catch(err => console.error("Failed to fetch users", err));
  }, []);

  return (
    <div className="admin-user-page">
      <h2 className="admin-title">User Management</h2>

      <div className="search-bar">
        <input type="text" placeholder="Search users..." />
      </div>

      <table className="user-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user._id}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role || 'User'}</td>
              <td>{user.active ? 'Active' : 'Inactive'}</td>
              <td>{new Date(user.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUserPage;
