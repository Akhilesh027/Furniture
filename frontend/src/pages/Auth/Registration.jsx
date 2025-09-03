import React, { useState } from 'react';
import axios from 'axios';
import './TradeLogin.css';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '',mobile:'' });

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('https://modellaliving.onrender.com/api/register', form);
      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="trade-login">
      <h1 className="main-title">Trade Login</h1>
      <div className="login-container">
        <div className="left-section">
          <h2 className="section-title">Register Trade Customers</h2>
          <p className="section-subtext">If you don't have an account, sign in with your email address.</p>
          <form className="login-form" onSubmit={handleSubmit}>
            <label>Name <span className="required">*</span></label>
            <input type="text" name="name" className="input-box" value={form.name} onChange={handleChange} required />

            <label>Email <span className="required">*</span></label>
            <input type="email" name="email" className="input-box" value={form.email} onChange={handleChange} required />
 <label>mobile Number <span className="required">*</span></label>
            <input type="number" name="mobile" className="input-box" value={form.mobile} onChange={handleChange} required />

            <label>Password <span className="required">*</span></label>
            <input type="password" name="password" className="input-box" value={form.password} onChange={handleChange} required />

            <button type="submit" className="sign-in-btn">Sign In</button>
          </form>
          <p className="forgot-password">Forgot Your Password?</p>
        </div>
      </div>
    </div>
  );
};

export default Register;
