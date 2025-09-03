import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ProfilePage.css";

const ProfilePage = () => {
  const [user, setUser] = useState({});
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [orderDetails, setOrderDetails] = useState(null);
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {
    if (userId) {
      fetchUserData();
      fetchOrders();
      fetchWishlist();
    }
  }, [userId]);

  const fetchUserData = () => {
    axios
      .get(`https://modellaliving.onrender.com/user/${userId}`)
      .then((res) => {
        setUser(res.data);
        setEditForm(res.data);
      })
      .catch((err) => console.error("Error fetching user:", err));
  };

  const fetchOrders = () => {
    axios
      .get(`https://modellaliving.onrender.com/api/order/user/${userId}`)
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Error fetching orders:", err));
  };

  const fetchWishlist = () => {
    axios
      .get(`https://modellaliving.onrender.com/api/wishlist/${userId}`)
      .then((res) => setWishlist(res.data.products || []))
      .catch((err) => console.error("Error fetching wishlist:", err));
  };

  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/login");
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (isEditing) {
      setEditForm(user); // Reset form if canceling edit
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm({ ...editForm, [name]: value });
  };

  const handleSaveProfile = () => {
    axios
      .put(`https://modellaliving.onrender.com/user/${userId}`, editForm)
      .then((res) => {
        setUser(res.data);
        setIsEditing(false);
        alert("Profile updated successfully!");
      })
      .catch((err) => {
        console.error("Error updating profile:", err);
        alert("Failed to update profile. Please try again.");
      });
  };

  const handleViewOrderDetails = (order) => {
    setOrderDetails(order);
  };

  const handleCloseOrderDetails = () => {
    setOrderDetails(null);
  };

  const removeFromWishlist = (productId) => {
    axios
      .delete(`https://modellaliving.onrender.com/api/wishlist/remove-item/${userId}/${productId}`)
      .then(() => {
        alert("Item removed from wishlist");
        fetchWishlist(); // Refresh wishlist
      })
      .catch((err) => {
        console.error("Error removing from wishlist:", err);
        alert("Failed to remove item from wishlist");
      });
  };

  const moveToCart = (product) => {
    axios
      .post(`https://modellaliving.onrender.com/api/cart/add-to-cart/${userId}`, {
        productId: product._id,
        quantity: 1
      })
      .then(() => {
        alert("Item moved to cart!");
        removeFromWishlist(product._id);
      })
      .catch((err) => {
        console.error("Error moving to cart:", err);
        alert("Failed to move item to cart");
      });
  };

  if (!userId) {
    return (
      <div className="profile-page">
        <div className="login-prompt">
          <h2>Please Log In</h2>
          <p>You need to be logged in to view your profile.</p>
          <button onClick={() => navigate("/login")} className="login-btn">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      {/* Order Details Modal */}
      {orderDetails && (
        <div className="modal-overlay">
          <div className="order-details-modal">
            <div className="modal-header">
              <h2>Order Details</h2>
              <button onClick={handleCloseOrderDetails} className="close-btn">
                &times;
              </button>
            </div>
            <div className="modal-content">
              <div className="order-info">
                <p><strong>Order ID:</strong> {orderDetails._id}</p>
                <p><strong>Order Date:</strong> {new Date(orderDetails.createdAt).toLocaleDateString("en-IN")}</p>
                <p><strong>Status:</strong> <span className={`status ${orderDetails.status?.toLowerCase() || "pending"}`}>{orderDetails.status || "Pending"}</span></p>
                <p><strong>Total Amount:</strong> ₹{orderDetails.total}</p>
              </div>
              
              <h3>Products</h3>
              <div className="order-products">
                {orderDetails.products?.map((item, index) => (
                  <div key={index} className="order-product-item">
                    <img 
                      src={`https://modellaliving.onrender.com/uploads/${item.images?.[0]}`} 
                      alt={item.name} 
                      className="product-thumbnail"
                    />
                    <div className="product-details">
                      <h4>{item.name}</h4>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: ₹{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <h3>Shipping Address</h3>
              {orderDetails.shippingAddress ? (
                <div className="shipping-address">
                  <p>{orderDetails.shippingAddress.street}</p>
                  <p>{orderDetails.shippingAddress.city}, {orderDetails.shippingAddress.state} {orderDetails.shippingAddress.zipCode}</p>
                  <p>{orderDetails.shippingAddress.country}</p>
                </div>
              ) : (
                <p>No shipping address provided</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="profile-container">
        {/* Sidebar */}
        <aside className="profile-sidebar">
          <div className="user-card">
            <img
              src="https://i.pravatar.cc/100?img=12"
              alt="User Avatar"
              className="avatar"
            />
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.mobile}</p>
            <div className="member-since">
              Member since {new Date(user.createdAt).toLocaleDateString("en-IN")}
            </div>
          </div>

          <nav className="profile-nav">
            <ul>
              <li 
                className={activeTab === "profile" ? "active" : ""}
                onClick={() => setActiveTab("profile")}
              >
                <i className="fas fa-user"></i> Profile
              </li>
              <li 
                className={activeTab === "orders" ? "active" : ""}
                onClick={() => setActiveTab("orders")}
              >
                <i className="fas fa-shopping-bag"></i> My Orders
              </li>
              <li 
                className={activeTab === "wishlist" ? "active" : ""}
                onClick={() => setActiveTab("wishlist")}
              >
                <i className="fas fa-heart"></i> Wishlist
              </li>
              <li 
                className={activeTab === "addresses" ? "active" : ""}
                onClick={() => setActiveTab("addresses")}
              >
                <i className="fas fa-map-marker-alt"></i> Addresses
              </li>
              <li className="logout" onClick={handleLogout}>
                <i className="fas fa-sign-out-alt"></i> Logout
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="profile-content">
          {activeTab === "profile" && (
            <>
              <div className="content-header">
                <h1>My Profile</h1>
                <button 
                  onClick={handleEditToggle}
                  className={`edit-btn ${isEditing ? "cancel" : ""}`}
                >
                  {isEditing ? "Cancel" : "Edit Profile"}
                </button>
              </div>
              
              <p className="subtitle">
                Manage your account information and preferences.
              </p>

              <section className="user-info">
                <h2>Account Details</h2>
                <div className="info-form">
                  <div className="form-group">
                    <label>Full Name</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="name"
                        value={editForm.name || ""}
                        onChange={handleInputChange}
                      />
                    ) : (
                      <div className="info-value">{user.name}</div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label>Email Address</label>
                    {isEditing ? (
                      <input
                        type="email"
                        name="email"
                        value={editForm.email || ""}
                        onChange={handleInputChange}
                      />
                    ) : (
                      <div className="info-value">{user.email}</div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label>Phone Number</label>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="mobile"
                        value={editForm.mobile || ""}
                        onChange={handleInputChange}
                      />
                    ) : (
                      <div className="info-value">{user.mobile || "Not provided"}</div>
                    )}
                  </div>
                  
                  {isEditing && (
                    <button onClick={handleSaveProfile} className="save-btn">
                      Save Changes
                    </button>
                  )}
                </div>
              </section>

              <section className="account-stats">
                <h2>Account Overview</h2>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon orders">
                      <i className="fas fa-shopping-bag"></i>
                    </div>
                    <div className="stat-info">
                      <h3>{orders.length}</h3>
                      <p>Orders</p>
                    </div>
                  </div>
                  
                  <div className="stat-card">
                    <div className="stat-icon wishlist">
                      <i className="fas fa-heart"></i>
                    </div>
                    <div className="stat-info">
                      <h3>{wishlist.length}</h3>
                      <p>Wishlist Items</p>
                    </div>
                  </div>
                  
                  <div className="stat-card">
                    <div className="stat-icon member">
                      <i className="fas fa-calendar-alt"></i>
                    </div>
                    <div className="stat-info">
                      <h3>{user.createdAt ? new Date(user.createdAt).getFullYear() : "N/A"}</h3>
                      <p>Member Since</p>
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}

          {activeTab === "orders" && (
            <>
              <div className="content-header">
                <h1>Order History</h1>
              </div>
              
              <p className="subtitle">
                View your past orders and their current status.
              </p>

              <section className="order-history">
                {orders.length > 0 ? (
                  <div className="orders-container">
                    {orders.map((order) => (
                      <div key={order._id} className="order-card">
                        <div className="order-header">
                          <div className="order-id">Order #: {order._id}</div>
                          <div className="order-date">
                            {new Date(order.createdAt).toLocaleDateString("en-IN")}
                          </div>
                        </div>
                        
                        <div className="order-body">
                          <div className="order-products-preview">
                            {order.products.slice(0, 3).map((item, i) => (
                              <img 
                                key={i}
                                src={`https://modellaliving.onrender.com/uploads/${item.images?.[0]}`} 
                                alt={item.name}
                                className="product-preview"
                              />
                            ))}
                            {order.products.length > 3 && (
                              <div className="more-items">+{order.products.length - 3} more</div>
                            )}
                          </div>
                          
                          <div className="order-summary">
                            <div className="order-total">₹{order.total}</div>
                            <div className={`order-status ${order.status?.toLowerCase() || "pending"}`}>
                              {order.status || "Pending"}
                            </div>
                          </div>
                        </div>
                        
                        <div className="order-footer">
                          <button 
                            onClick={() => handleViewOrderDetails(order)}
                            className="view-details-btn"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <i className="fas fa-shopping-bag"></i>
                    <h3>No orders yet</h3>
                    <p>You haven't placed any orders with us.</p>
                    <button onClick={() => navigate("/products")} className="shop-now-btn">
                      Start Shopping
                    </button>
                  </div>
                )}
              </section>
            </>
          )}

          {activeTab === "wishlist" && (
            <>
              <div className="content-header">
                <h1>My Wishlist</h1>
              </div>
              
              <p className="subtitle">
                Your saved items for later.
              </p>

              <section className="wishlist-section">
                {wishlist.length > 0 ? (
                  <div className="wishlist-grid">
                    {wishlist.map((product) => (
                      <div key={product._id} className="wishlist-item">
                        <img 
                          src={`https://modellaliving.onrender.com/uploads/${product.images?.[0]}`} 
                          alt={product.name}
                          className="wishlist-image"
                        />
                        <div className="wishlist-details">
                          <h3>{product.name}</h3>
                          <p className="wishlist-price">₹{product.price}</p>
                          <div className="wishlist-actions">
                            <button 
                              onClick={() => moveToCart(product)}
                              className="move-to-cart-btn"
                            >
                              <i className="fas fa-shopping-cart"></i> Move to Cart
                            </button>
                            <button 
                              onClick={() => removeFromWishlist(product._id)}
                              className="remove-wishlist-btn"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <i className="fas fa-heart"></i>
                    <h3>Your wishlist is empty</h3>
                    <p>Save items you love for later.</p>
                    <button onClick={() => navigate("/products")} className="shop-now-btn">
                      Browse Products
                    </button>
                  </div>
                )}
              </section>
            </>
          )}

          {activeTab === "addresses" && (
            <>
              <div className="content-header">
                <h1>Saved Addresses</h1>
                <button className="add-address-btn">
                  <i className="fas fa-plus"></i> Add New Address
                </button>
              </div>
              
              <p className="subtitle">
                Manage your shipping addresses for faster checkout.
              </p>

              <section className="addresses-section">
                <div className="empty-state">
                  <i className="fas fa-map-marker-alt"></i>
                  <h3>No addresses saved</h3>
                  <p>Add your first address to make checkout easier.</p>
                  <button className="add-address-btn primary">
                    <i className="fas fa-plus"></i> Add Address
                  </button>
                </div>
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProfilePage;