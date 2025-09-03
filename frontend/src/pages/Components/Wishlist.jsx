import React, { useEffect, useState } from "react";
import "./WishlistPage.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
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

const WishlistPage = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [suggestedProducts, setSuggestedProducts] = useState([]);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      setError("Please login to view your wishlist");
      return;
    }

    const fetchWishlist = async () => {
      try {
        const res = await axios.get(
          `https://modellaliving.onrender.com/api/wishlist/${userId}`
        );
        console.log("Fetched wishlist data:", res.data);
        setWishlistItems(res.data.items || []);
        
        // Fetch suggested products
        try {
          const suggestionsRes = await axios.get('https://modellaliving.onrender.com/api/products/suggested');
          setSuggestedProducts(suggestionsRes.data.slice(0, 4));
        } catch (suggestionError) {
          console.error("Could not load suggestions:", suggestionError);
        }
      } catch (err) {
        setError("Failed to load wishlist");
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, [userId]);

  const removeFromWishlist = async (productId) => {
    try {
      if (!userId || !productId) {
        console.warn("Missing userId or productId");
        return;
      }

      const res = await axios.delete(`https://modellaliving.onrender.com/api/wishlist/remove/${userId}/${productId}`);
      
      const updatedWishlist = res.data.cart?.products || [];
      setWishlistItems(updatedWishlist);

      console.log("Updated wishlist:", updatedWishlist);
    } catch (err) {
      console.error("Deletion error:", err.response?.data || err.message);
    }
  };

  const addToCart = async (product) => {
    try {
      if (!userId) {
        alert("Please login to add items to cart");
        return;
      }

      const res = await axios.post("https://modellaliving.onrender.com/api/cart/add", {
        userId,
        productId: product.productId,
        quantity: 1,
      });

      // Remove from wishlist after adding to cart
      removeFromWishlist(product.productId);
    } catch (error) {
      alert("Failed to add to cart");
      console.error(error);
    }
  };

  const moveAllToCart = async () => {
    if (!wishlistItems.length) return;
    
    for (const item of wishlistItems) {
      await addToCart(item);
    }
  };

  const continueShopping = () => {
    navigate('/new');
  };

  if (loading) {
    return (
      <div className="wishlist-page-container">
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Loading your wishlist...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="wishlist-page-container">
        <div className="error-state">
          <div className="error-icon">⚠️</div>
          <h2>{error}</h2>
          {error.includes("login") && (
            <button 
              className="login-btn"
              onClick={() => navigate('/login')}
            >
              Login Now
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page-container">
      <div className="wishlist-header">
        <h1 className="page-title">Your Wishlist</h1>
        {wishlistItems.length > 0 && (
          <div className="wishlist-actions">
            <p className="wishlist-count">{wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'}</p>
            <button className="move-all-btn" onClick={moveAllToCart}>
              Move All to Cart
            </button>
          </div>
        )}
      </div>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <div className="empty-icon">❤️</div>
          <h2>Your wishlist is empty</h2>
          <p>Save your favorite items here for later</p>
          <button className="continue-shopping-btn" onClick={continueShopping}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="wishlist-grid">
            {wishlistItems.map((item) => (
              <div className="wishlist-card" key={item._id}>
                <div className="card-image-container">
                  <img
                    src={`https://modellaliving.onrender.com/uploads/${item.images}`}
                    alt={item.name}
                    className="product-image"
                  />
                  <button
                    className="wishlist-remove-btn"
                    onClick={() => removeFromWishlist(item.productId)}
                    aria-label="Remove from wishlist"
                  >
                    ✕
                  </button>
                </div>
                <div className="card-details">
                  <h3 className="product-title">{item.name}</h3>
                  <p className="product-description">
                    {item.description || "No description available."}
                  </p>
                  <div className="price-stock-container">
                    <p className="product-price">₹{item.price}</p>
                    <p className={`product-stock ${item.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                      {item.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </p>
                  </div>
                  <button 
                    className="add-to-cart-btn"
                    onClick={() => addToCart(item)}
                    disabled={item.stock <= 0}
                  >
                    {item.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {suggestedProducts.length > 0 && (
            <div className="suggested-section">
              <h2>You might also like</h2>
              <div className="suggested-grid">
                {suggestedProducts.map(product => (
                  <div key={product._id} className="suggested-card">
                    <img 
                      src={imageMap[product.images] || `https://modellaliving.onrender.com/uploads/${product.images}`} 
                      alt={product.name}
                    />
                    <h4>{product.name}</h4>
                    <p>₹{product.price}</p>
                    <button 
                      className="view-product-btn"
                      onClick={() => navigate(`/product/${product._id}`)}
                    >
                      View Product
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default WishlistPage;