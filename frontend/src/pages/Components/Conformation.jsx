import React from 'react';
import { useNavigate } from 'react-router-dom';
import './OrderConfirmation.css'; // optional custom styling

const OrderConfirmation = () => {
  const navigate = useNavigate();

  const handleBackHome = () => {
    navigate('/');
  };

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <h1>✅ Order Placed Successfully!</h1>
        <p>Thank you for your purchase. Your order has been received and is being processed.</p>
        <p>You will receive a confirmation email shortly.</p>
        <button className="home-btn" onClick={handleBackHome}>
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
