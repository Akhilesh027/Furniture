import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css'
import AdminDashboard from './pages/Dashboard';
import AdminOrdersPage from './pages/AdminOrders';
import Sidebar from './pages/Sidebar';
import ProductList from './pages/ListProduct';
import ProductForm from './pages/ProductForm';
import AdminUserPage from './pages/User';
import AdminProductsPage from './pages/AdminProductPage';

const app = () => {
  return (
    <Router>
      <div className="admin-dashboard">
        <Sidebar/>
        <div className="main-content">
          <Routes>
            <Route path='/' element={<AdminDashboard/>}/>
            <Route path="/admin/orders" element={<AdminOrdersPage />} />
            <Route path="/admin/products" element={<AdminProductsPage />} />
            <Route path="/admin/users" element={<AdminUserPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default app;
