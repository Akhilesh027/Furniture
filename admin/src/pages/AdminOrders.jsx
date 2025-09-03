import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminOrdersPage.css';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch orders on load
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:5500/api/admin/orders');
        setOrders(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching orders:', error);
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // Handle status change
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.patch(`http://localhost:5500/api/admin/orders/${orderId}/status`, {
        status: newStatus,
      });

      // Update UI locally
      setOrders(orders.map(order =>
        order._id === orderId ? { ...order, status: newStatus } : order
      ));
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('Failed to update order status.');
    }
  };

  if (loading) return <p>Loading orders...</p>;

  return (
    <div className="admin-orders-page">
      <h1>Admin Orders</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>User</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Payment</th>
              <th>Date</th>
              <th>Total (₹)</th>
              <th>Products</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id}>
                <td>{order._id}</td>
                <td>
                  <strong>{order.fullName}</strong>
                  <br />
                  {order.email}
                </td>
                <td>
                  {order.phone}
                </td>
                <td>
                  {order.address}, {order.state} - {order.pincode}
                </td>
                <td>{order.paymentMethod.toUpperCase()}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td>{order.total.toFixed(2)}</td>
                <td>
                  <ul>
                    {order.products.map((p, idx) => (
                      <li key={idx}>
                        {p.name} × {p.quantity} (₹{p.price})
                      </li>
                    ))}
                  </ul>
                </td>
                <td>
                  <select
                    value={order.status || 'pending'}
                    onChange={e => handleStatusChange(order._id, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminOrdersPage;
