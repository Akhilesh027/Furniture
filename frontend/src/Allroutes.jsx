import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Newproduct from './pages/NewProduct/ProductList';
import ProductPage from './pages/NewProduct/Productdetail';
import TradeLogin from './pages/Auth/Login';
import CartPage from './pages/Components/Cart';
import WishlistPage from './pages/Components/Wishlist';
import BillingPage from './pages/Billing/Billing';
import Register from './pages/Auth/Registration';
import OrderConfirmation from './pages/Components/Conformation';
import ProfilePage from './pages/Components/Profile';
import AboutUs from './pages/Home/About';
import Services from './pages/Home/Services';
import ContactUs from './pages/Home/Contact';


function Allroutes() {
  return (
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/new" element={<Newproduct />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/login" element={<TradeLogin />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/billing" element={<BillingPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/conformation" element={<OrderConfirmation />} />
        <Route path="/product/:id" element={<ProductPage />} />
<Route path="/category/:mainCategory" element={<Newproduct />} />
<Route path="/category/:mainCategory/:subCategory" element={<Newproduct />} />

      </Routes>

  );
}

export default Allroutes;
