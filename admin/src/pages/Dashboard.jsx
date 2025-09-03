import React, { useEffect, useState } from 'react';
import Sidebar from '../pages/Sidebar';
import OverviewCard from '../pages/Overviewcard';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalUsers: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('http://localhost:5500/api/admin/stats');
        setStats(res.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  const cardData = [
    { title: 'Total Orders', value: stats.totalOrders, color: '#4CAF50' },
    { title: 'Total Revenue', value: `₹${stats.totalRevenue}`, color: '#2196F3' },
    { title: 'Total Products', value: stats.totalProducts, color: '#FFC107' },
    { title: 'Pending Orders', value: stats.pendingOrders, color: '#FF5722' },
    { title: 'Completed Orders', value: stats.completedOrders, color: '#00BCD4' },
    { title: 'Total Users', value: stats.totalUsers, color: '#9C27B0' },
  ];

  return (
    <div className="admin-dashboard">

      <div className="dashboard-content">
        <h1>Admin Dashboard</h1>
        <div className="overview-grid">
          {cardData.map((card, index) => (
            <OverviewCard key={index} {...card} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
