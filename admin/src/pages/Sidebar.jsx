import React from 'react';
import './Sidebar.css';
import { Link } from 'react-router-dom';
const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>
      <ul>
        <Link to='/' className='Link'>Dashboard</Link>
        <Link to='/admin/orders' className='Link'>Orders</Link>
        <Link to='/admin/products' className='Link'>Products</Link>
        <Link to='/admin/users' className='Link'>Users</Link>
      
      </ul>
    </div>
  );
};

export default Sidebar;
