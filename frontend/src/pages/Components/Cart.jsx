import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './CartPage.css';

// Import product images
import p1 from "../images/p1.webp";
import p2 from "../images/p2.webp";
import p3 from "../images/p3.webp";
import p4 from "../images/p4.webp";
import p5 from "../images/p5.webp";
import p6 from "../images/p6.webp";
import p7 from "../images/p7.webp";
import p8 from "../images/p8.webp";

const imageMap = {
  "p1.webp": p1,
  "p2.webp": p2,
  "p3.webp": p3,
  "p4.webp": p4,
  "p5.webp": p5,
  "p6.webp": p6,
  "p7.webp": p7,
  "p8.webp": p8,
};

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');
  const [suggestedProducts, setSuggestedProducts] = useState([]);
  const userId = localStorage.getItem('userId');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      if (!userId) return;
      setLoading(true);
      try {
        const res = await axios.get(`https://modellaliving.onrender.com/api/cart/${userId}`);
        setCartItems(res.data.products || []);
        
        // Fetch suggested products
        const suggestionsRes = await axios.get('https://modellaliving.onrender.com/api/products/suggested');
        setSuggestedProducts(suggestionsRes.data.slice(0, 4));
      } catch (error) {
        console.error('Failed to fetch cart:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, [userId]);

  const getSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    setLoading(true);
    try {
      const res = await axios.put(`https://modellaliving.onrender.com/api/cart/update-quantity/${userId}`, {
        productId,
        quantity: newQuantity,
      });
      setCartItems(res.data.cart.products || []);
    } catch (error) {
      console.error('Failed to update quantity:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    setLoading(true);
    try {
      const res = await axios.delete(`https://modellaliving.onrender.com/api/cart/remove-item/${userId}/${productId}`);
      setCartItems(res.data.cart.products || []);
    } catch (error) {
      console.error('Failed to remove item:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === 'SAVE10') {
      setDiscount(getSubtotal() * 0.1); // 10% discount
      setPromoMessage('Promo code applied successfully!');
    } else if (promoCode.toUpperCase() === 'WELCOME15') {
      setDiscount(getSubtotal() * 0.15); // 15% discount
      setPromoMessage('Promo code applied successfully!');
    } else {
      setDiscount(0);
      setPromoMessage('Invalid promo code. Try SAVE10 or WELCOME15.');
    }
  };

  const shipping = getSubtotal() > 1000 ? 0 : 50;
  const subtotal = getSubtotal();
  const total = subtotal - discount + shipping;

  const handleProceedToCheckout = () => {
    const productIds = cartItems.map(item => item.productId);
    const quantities = cartItems.map(item => item.quantity);
    navigate(`/billing?productIds=${productIds.join(',')}&quantities=${quantities.join(',')}`);
  };

  const continueShopping = () => {
    navigate('/new');
  };

  const addSuggestedToCart = async (productId) => {
    try {
      await axios.post(`https://modellaliving.onrender.com/api/cart/add-to-cart/${userId}`, {
        productId,
        quantity: 1
      });
      
      // Refresh cart
      const res = await axios.get(`https://modellaliving.onrender.com/api/cart/${userId}`);
      setCartItems(res.data.products || []);
      
      alert('Product added to cart!');
    } catch (error) {
      console.error('Failed to add product to cart:', error);
    }
  };

  return (
    <div className="cart-page-container">
      <div className="cart-header">
        <h1 className="page-title">Your Shopping Cart</h1>
        <p className="cart-items-count">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</p>
      </div>

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Loading your cart...</p>
        </div>
      ) : (
        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h2>Your cart is empty</h2>
              <p>Looks like you haven't added anything to your cart yet.</p>
              <button className="continue-shopping-btn" onClick={continueShopping}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="cart-main-section">
                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <div className="cart-item" key={item._id}>
                      <div className="item-image-container">
                        <img 
                          src={imageMap[item.images] || `https://modellaliving.onrender.com/uploads/${item.images}`} 
                          alt={item.name} 
                          className="product-image" 
                        />
                      </div>
                      <div className="item-details">
                        <h2 className="product-title">{item.name}</h2>
                        <p className="product-description">{item.description || 'No description available.'}</p>
                        <p className="product-price">₹{item.price.toLocaleString()}</p>
                        
                        <div className="item-actions">
                          <div className="qty-section">
                            <span className="qty-label">Quantity:</span>
                            <div className="qty-controls">
                              <button 
                                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                              >
                                −
                              </button>
                              <span className="quantity">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
                                +
                              </button>
                            </div>
                          </div>
                          
                          <button 
                            className="remove-btn" 
                            onClick={() => removeFromCart(item.productId)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {suggestedProducts.length > 0 && (
                  <div className="suggested-products">
                    <h3>You might also like</h3>
                    <div className="suggested-products-grid">
                      {suggestedProducts.map(product => (
                        <div key={product._id} className="suggested-product">
                          <img 
                            src={imageMap[product.images] || `http://192.168.0.100:5500/uploads/${product.images}`} 
                            alt={product.name}
                          />
                          <h4>{product.name}</h4>
                          <p>₹{product.price.toLocaleString()}</p>
                          <button 
                            onClick={() => addSuggestedToCart(product._id)}
                            className="add-suggested-btn"
                          >
                            Add to Cart
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="cart-summary-section">
                <div className="cart-summary">
                  <h3>Order Summary</h3>
                  
                  <div className="summary-line">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  
                  <div className="summary-line discount-line">
                    <span>Discount</span>
                    <span>-₹{discount.toLocaleString()}</span>
                  </div>
                  
                  <div className="summary-line">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  
                  <div className="summary-line total">
                    <span><strong>Total</strong></span>
                    <span><strong>₹{total.toLocaleString()}</strong></span>
                  </div>
                  
                  <div className="promo-section">
                    <div className="promo-input-group">
                      <input 
                        type="text" 
                        placeholder="Enter promo code" 
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                      />
                      <button onClick={applyPromoCode}>Apply</button>
                    </div>
                    {promoMessage && <p className={`promo-message ${discount > 0 ? 'success' : 'error'}`}>{promoMessage}</p>}
                    <div className="promo-codes">
                      <p>Try: <span>SAVE10</span> (10% off) or <span>WELCOME15</span> (15% off)</p>
                    </div>
                  </div>
                  
                  <button 
                    className="checkout-btn"
                    onClick={handleProceedToCheckout}
                  >
                    Proceed to Checkout
                  </button>
                  
                  <div className="security-notice">
                    <p>🔒 Your transaction is secure and your data is encrypted</p>
                  </div>
                </div>
                
                <div className="shipping-info">
                  <h4>Shipping Information</h4>
                  <p>Free shipping on orders over ₹1000</p>
                  <p>Estimated delivery: 2-5 business days</p>
                  <p>Easy returns within 30 days</p>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default CartPage;