import React, { useEffect, useState } from 'react';
import './BillingPage.css';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BillingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const productIdsParam = queryParams.get('productIds');
  const quantitiesParam = queryParams.get('quantities');

  const productIds = productIdsParam ? productIdsParam.split(',') : [];
  const quantities = quantitiesParam
    ? quantitiesParam.split(',').map(q => parseInt(q, 10))
    : [];

  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod',
  });

  const shipping = 50;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const responses = await Promise.all(
          productIds.map(id =>
            axios.get(`https://modellaliving.onrender.com/api/products/${id}`)
          )
        );
        let fetchedProducts = responses.map(res => res.data);

        // Merge quantities into fetched products (match by index)
        fetchedProducts = fetchedProducts.map((product, index) => ({
          ...product,
          quantity: quantities[index] || 1, // fallback to 1 if not found
        }));

        setProducts(fetchedProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    if (productIds.length > 0) fetchProducts();
  }, [productIds, quantities]);

  const getSubtotal = () =>
    products.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const subtotal = getSubtotal();
  const total = subtotal + shipping;

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    const orderData = {
  userId: localStorage.getItem('userId'), // ✅ add this line
  ...formData,
  subtotal,
  shipping,
  total,
  products: products.map(p => ({
    productId: p._id,
    name: p.name,
    price: p.price,
    image: p.image,
    quantity: p.quantity,
  })),
};


    try {
      await axios.post('https://modellaliving.onrender.com/api/orders', orderData);
      alert('Order placed successfully!');
      navigate('/conformation'); // use navigate instead of Navigate component
    } catch (error) {
      console.error('Order submission failed:', error);
      alert('Order failed. Try again.');
    }
  };

  return (
    <div className="billing-container">
      <h1 className="page-title">Billing Details</h1>
      <div className="billing-wrapper">
        {/* Billing Form */}
        <form className="billing-form" onSubmit={handleSubmit}>
          <h2>Customer Information</h2>
          {[
            { label: 'Full Name', name: 'fullName' },
            { label: 'Email', name: 'email', type: 'email' },
            { label: 'Phone', name: 'phone', type: 'tel' },
          ].map(field => (
            <div className="form-group" key={field.name}>
              <label>{field.label}</label>
              <input
                type={field.type || 'text'}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
              />
            </div>
          ))}
          <div className="form-group">
            <label>Address</label>
            <textarea
              rows="3"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>State</label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Pincode</label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <button type="submit" className="pay-btn">
            Pay Now
          </button>
        </form>

        {/* Product Summary */}
        <div className="product-summary">
          <h2>Order Summary</h2>
          {products.map(product => (
            <div className="product-box" key={product._id}>
              <img src={`${product.images}`} alt={product.name} />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>Price: ₹{product.price}</p>
                <p>Quantity: {product.quantity}</p> {/* show quantity */}
                <p>Total: ₹{(product.price * product.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}
          <hr />
          <div className="totals">
            <p>Subtotal: <span>₹{subtotal.toFixed(2)}</span></p>
            <p>Shipping: <span>₹{shipping.toFixed(2)}</span></p>
            <h3>Total: <span>₹{total.toFixed(2)}</span></h3>
          </div>

          <div className="payment-methods">
            <h2>Payment Method</h2>
            <div className="payment-option">
              <input
                type="radio"
                id="cod"
                name="paymentMethod"
                value="cod"
                checked={formData.paymentMethod === 'cod'}
                onChange={handleChange}
              />
              <label htmlFor="cod">Cash on Delivery</label>
            </div>
            <div className="payment-option">
              <input
                type="radio"
                id="razorpay"
                name="paymentMethod"
                value="razorpay"
                checked={formData.paymentMethod === 'razorpay'}
                onChange={handleChange}
              />
              <label htmlFor="razorpay">Razorpay</label>
            </div>
          </div>
        
        </div>
      </div>
    </div> 
  );
};

export default BillingPage;
