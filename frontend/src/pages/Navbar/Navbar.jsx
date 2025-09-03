import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import chair from '../images/chair.webp'
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (!menuOpen) {
      setDropdownOpen(null);
    }
  };

  const toggleDropdown = (name) => {
    if (dropdownOpen === name) {
      setDropdownOpen(null);
    } else {
      setDropdownOpen(name);
    }
  };

  const closeAll = () => {
    setMenuOpen(false);
    setDropdownOpen(null);
  };

  const handleCartClick = () => {
    if (localStorage.getItem("userId")) {
      navigate("/cart");
      closeAll();
    } else {
      navigate("/login");
      closeAll();
    }
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          {/* Logo */}
          <Link to="/" className="logo-link" onClick={closeAll}>
            <div className="logo">
              MODELLALIVING
              <br />
              <span>FURNITURE</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <div className="nav-item">
              <Link to="/new" className="nav-link">
                NEW ARRIVALS
              </Link>
            </div>

          <div 
  className="nav-item dropdown-trigger"
  onMouseEnter={() => setDropdownOpen("furniture")}
  onMouseLeave={() => setDropdownOpen(null)}
>
  <span className="nav-link">
    FURNITURE <i className="fas fa-chevron-down"></i>
  </span>
  {dropdownOpen === "furniture" && (
    <div className="mega-dropdown">
      <div className="dropdown-content">
        {/* ------- COLUMN 1 ------- */}
        <div className="dropdown-column">
          <h4>Seating</h4>
          <ul>
            <li><Link to="/category/Occasional Chairs and Accent Chairs" onClick={closeAll}>Occasional & Accent Chairs</Link></li>
            <li><Link to="/category/Armchairs and Lounge Chairs" onClick={closeAll}>Armchairs & Lounge Chairs</Link></li>
            <li><Link to="/category/Chaise Longues" onClick={closeAll}>Chaise Longues</Link></li>
            <li><Link to="/category/Dining Chairs" onClick={closeAll}>Dining Chairs</Link></li>
            <li><Link to="/category/Rocking Chairs" onClick={closeAll}>Rocking Chairs</Link></li>
            <li className="nested">
              <span>Sofas</span>
              <ul>
                <li><Link to="/category/Sofas/Three Seater Sofas" onClick={closeAll}>Three Seater</Link></li>
                <li><Link to="/category/Sofas/Two Seater Sofas" onClick={closeAll}>Two Seater</Link></li>
                <li><Link to="/category/Sofas/Corner Sofas" onClick={closeAll}>Corner Sofas</Link></li>
                <li><Link to="/category/Sofas/Modular Sofas" onClick={closeAll}>Modular Sofas</Link></li>
              </ul>
            </li>
            <li><Link to="/category/Sofa Beds" onClick={closeAll}>Sofa Beds</Link></li>
            <li><Link to="/category/Stools" onClick={closeAll}>Stools</Link></li>
          </ul>
        </div>

        {/* ------- COLUMN 2 ------- */}
        <div className="dropdown-column">
          <h4>Tables</h4>
          <ul>
            <li><Link to="/category/Coffee" onClick={closeAll}>Coffee Tables</Link></li>
            <li><Link to="/category/Dining Table and Chair Sets" onClick={closeAll}>Dining Sets</Link></li>
          </ul>
          
          <h4>Bedroom</h4>
          <ul>
            <li><Link to="/category/Sideboards" onClick={closeAll}>Sideboards</Link></li>
            <li><Link to="/category/Beds" onClick={closeAll}>Beds</Link></li>
            <li><Link to="/category/Bedside Tables" onClick={closeAll}>Bedside Tables</Link></li>
            <li><Link to="/category/Dressing Tables" onClick={closeAll}>Dressing Tables</Link></li>
            <li><Link to="/category/Wardrobes" onClick={closeAll}>Wardrobes</Link></li>
          </ul>
        </div>

        {/* ------- COLUMN 3 ------- */}
        <div className="dropdown-column">
          <h4>More Categories</h4>
          <ul>
            <li><Link to="/category/Home office and Gaming chairs" onClick={closeAll}>Office & Gaming Chairs</Link></li>
            <li><Link to="/category/Storage" onClick={closeAll}>Storage Solutions</Link></li>
            <li><Link to="/category/Outdoor" onClick={closeAll}>Outdoor Furniture</Link></li>
            <li><Link to="/category/Decor" onClick={closeAll}>Home Decor</Link></li>
            <li><Link to="/category/Lighting" onClick={closeAll}>Lighting</Link></li>
          </ul>
        </div>

        {/* ------- IMAGE GRID SECTION ------- */}
        <div className="dropdown-images">
          <img src={chair} alt="Chair 1" />
          <img src={chair} alt="Chair 2" />
          <img src={chair} alt="Chair 3" />
        </div>
      </div>
    </div>
  )}
</div>


            <div className="nav-item">
              <Link to="/about" className="nav-link" onClick={closeAll}>
                ABOUT
              </Link>
            </div>

            <div className="nav-item">
              <Link to="/services" className="nav-link" onClick={closeAll}>
                SERVICES
              </Link>
            </div>

            <div className="nav-item">
              <Link to="/contact" className="nav-link" onClick={closeAll}>
                CONTACT US
              </Link>
            </div>
          </nav>

          {/* Right side icons */}
          <div className="nav-icons">
            <div className="search-box">
              <i className="fas fa-search"></i>
              <input type="text" placeholder="Search..." />
            </div>
            
            {localStorage.getItem("userId") ? (
              <>
                <button onClick={handleCartClick} className="icon-link">
                  <i className="fas fa-shopping-bag"></i>
                </button>
                <Link to="/wishlist" className="icon-link">
                  <i className="fas fa-heart"></i>
                </Link>
                <Link to="/profile" className="icon-link">
                  <i className="fas fa-user-circle"></i>
                </Link>
                <button 
                  onClick={() => {
                    localStorage.removeItem("userId");
                    window.location.reload();
                  }} 
                  className="logout-btn"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="icon-link">
                <i className="fas fa-user-circle"></i>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button 
            className={`hamburger ${menuOpen ? "active" : ""}`} 
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${menuOpen ? "active" : ""}`}>
          <div className="mobile-nav-content">
            <Link to="/new" className="mobile-nav-link" onClick={closeAll}>
              NEW ARRIVALS
            </Link>

            <div className="mobile-dropdown">
              <button 
                className="mobile-dropdown-btn"
                onClick={() => toggleDropdown("furniture-mobile")}
              >
                FURNITURE <i className={`fas ${dropdownOpen === "furniture-mobile" ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
              </button>
              
              <div className={`mobile-dropdown-content ${dropdownOpen === "furniture-mobile" ? "active" : ""}`}>
                <div className="mobile-dropdown-section">
                  <h4>Seating</h4>
                  <Link to="/category/Occasional Chairs and Accent Chairs" onClick={closeAll}>Occasional & Accent Chairs</Link>
                  <Link to="/category/Armchairs and Lounge Chairs" onClick={closeAll}>Armchairs & Lounge Chairs</Link>
                  <Link to="/category/Chaise Longues" onClick={closeAll}>Chaise Longues</Link>
                  <Link to="/category/Dining Chairs" onClick={closeAll}>Dining Chairs</Link>
                  <Link to="/category/Rocking Chairs" onClick={closeAll}>Rocking Chairs</Link>
                  
                  <div className="mobile-dropdown">
                    <button 
                      className="mobile-dropdown-btn nested"
                      onClick={() => toggleDropdown("sofas-mobile")}
                    >
                      Sofas <i className={`fas ${dropdownOpen === "sofas-mobile" ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
                    </button>
                    
                    <div className={`mobile-dropdown-content ${dropdownOpen === "sofas-mobile" ? "active" : ""}`}>
                      <Link to="/category/Sofas/Three Seater Sofas" onClick={closeAll}>Three Seater</Link>
                      <Link to="/category/Sofas/Two Seater Sofas" onClick={closeAll}>Two Seater</Link>
                      <Link to="/category/Sofas/Corner Sofas" onClick={closeAll}>Corner Sofas</Link>
                      <Link to="/category/Sofas/Modular Sofas" onClick={closeAll}>Modular Sofas</Link>
                    </div>
                  </div>
                  
                  <Link to="/category/Sofa Beds" onClick={closeAll}>Sofa Beds</Link>
                  <Link to="/category/Stools" onClick={closeAll}>Stools</Link>
                </div>

                <div className="mobile-dropdown-section">
                  <h4>Tables</h4>
                  <Link to="/category/Coffee" onClick={closeAll}>Coffee Tables</Link>
                  <Link to="/category/Dining Table and Chair Sets" onClick={closeAll}>Dining Sets</Link>
                </div>

                <div className="mobile-dropdown-section">
                  <h4>Bedroom</h4>
                  <Link to="/category/Sideboards" onClick={closeAll}>Sideboards</Link>
                  <Link to="/category/Beds" onClick={closeAll}>Beds</Link>
                  <Link to="/category/Bedside Tables" onClick={closeAll}>Bedside Tables</Link>
                  <Link to="/category/Dressing Tables" onClick={closeAll}>Dressing Tables</Link>
                  <Link to="/category/Wardrobes" onClick={closeAll}>Wardrobes</Link>
                </div>

                <div className="mobile-dropdown-section">
                  <h4>More Categories</h4>
                  <Link to="/category/Home office and Gaming chairs" onClick={closeAll}>Office & Gaming Chairs</Link>
                  <Link to="/category/Storage" onClick={closeAll}>Storage Solutions</Link>
                  <Link to="/category/Outdoor" onClick={closeAll}>Outdoor Furniture</Link>
                  <Link to="/category/Decor" onClick={closeAll}>Home Decor</Link>
                  <Link to="/category/Lighting" onClick={closeAll}>Lighting</Link>
                </div>
              </div>
            </div>

            <Link to="/about" className="mobile-nav-link" onClick={closeAll}>
              ABOUT
            </Link>

            <Link to="/services" className="mobile-nav-link" onClick={closeAll}>
              SERVICES
            </Link>

            <Link to="/contact" className="mobile-nav-link" onClick={closeAll}>
              CONTACT US
            </Link>

            <div className="mobile-nav-icons">
              <button className="mobile-icon-link" onClick={handleCartClick}>
                <i className="fas fa-shopping-bag"></i> Cart
              </button>
              <Link to="/wishlist" className="mobile-icon-link" onClick={closeAll}>
                <i className="fas fa-heart"></i> Wishlist
              </Link>
              <Link to="/profile" className="mobile-icon-link">
                  <i className="fas fa-user-circle"></i>Profile
                </Link>
            </div>

            <div className="mobile-auth">
              {localStorage.getItem("userId") ? (
                <button 
                  onClick={() => {
                    localStorage.removeItem("userId");
                    window.location.reload();
                    closeAll();
                  }} 
                  className="mobile-logout-btn"
                >
                  Logout
                </button>
              ) : (
                <Link to="/login" className="mobile-login-btn" onClick={closeAll}>
                  Login / Register
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;