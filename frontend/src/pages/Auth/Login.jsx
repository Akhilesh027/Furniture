import React, { useState } from 'react';
import './TradeLogin.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

const TradeLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

 const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post('https://modellaliving.onrender.com/api/login', {
      email,
      password
    });

    // Check if the response contains a user object and _id
    if (res.data && res.data.user && res.data.user._id) {
      const userId = res.data.user._id;
      
      // Save userId to localStorage
      localStorage.setItem('userId', userId);

      console.log('User is logged in:', userId);
      alert(res.data.message);
      
      // Redirect after login
      window.location.href = '/';
    } else {
      alert('Invalid login response. User ID not found.');
    }
  } catch (err) {
    alert(err.response?.data?.error || 'Login failed');
  }
};

  return (
    <div className="trade-login">
      <h1 className="main-title">Trade Login</h1>
      <div className="login-container">
        {/* Left - Existing Customers */}
        <div className="left-section">
          <h2 className="section-title">Registered Trade Customers</h2>
          <p className="section-subtext">
            If you have an account, sign in with your email address.
          </p>
<form className="login-form" onSubmit={handleLogin}>
  <label>Email <span className="required">*</span></label>
  <input
    type="email"
    className="input-box"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
  />

  <label>Password <span className="required">*</span></label>
  <input
    type="password"
    className="input-box"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />

  <button type="submit" className="sign-in-btn">Sign In</button>
</form>

          <p className="forgot-password">Forgot Your Password?</p>
        </div>

        {/* Right - New Trade Account */}
        <div className="right-section">
          <h2 className="section-title">New Trade Account</h2>
          <p className="section-subtext">
            If you represent a company, sign up for a trade account with us.
            Creating a trade account provides all company members with access to
            B2B features like quoting, wishlists, quick order, and more.
          </p>
<Link to='/register'>          <button className="create-account-btn">Create a Trade Account</button>
</Link>
        </div>
      </div>
    </div>
  );
};

export default TradeLogin;
