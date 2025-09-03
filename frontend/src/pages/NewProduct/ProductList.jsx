import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import "./ProductList.css";
import axios from "axios";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [filters, setFilters] = useState({
    color: "",
    brand: "",
    range: "",
    category: "",
    subCategory: "",
  });

  // track expand/collapse for each filter section
  const [openSections, setOpenSections] = useState({
    category: true,
    subCategory: true,
    color: true,
    brand: true,
    range: true,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const { mainCategory, subCategory } = useParams();

  useEffect(() => {
    fetch("https://modellaliving.onrender.com/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);

        const cats = [...new Set(data.map((p) => p.category).filter(Boolean))];
        setCategories(cats);

        const subs = [...new Set(data.map((p) => p.subCategory).filter(Boolean))];
        setSubCategories(subs);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  useEffect(() => {
    let result = [...products];
    if (filters.color) result = result.filter((p) => p.color === filters.color);
    if (filters.brand) result = result.filter((p) => p.brand === filters.brand);
    if (filters.range) result = result.filter((p) => p.range === filters.range);
    if (filters.category || mainCategory) {
      const selected = filters.category || mainCategory;
      result = result.filter((p) => p.category === selected);
    }
    if (filters.subCategory || subCategory) {
      const selected = filters.subCategory || subCategory;
      result = result.filter((p) => p.subCategory === selected);
    }
    setFilteredProducts(result);
  }, [filters, products, mainCategory, subCategory]);

  const handleAction = async (url, product) => {
    try {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        alert("Please login first.");
        return;
      }
      const res = await axios.post(url, {
        userId,
        productId: product._id,
        quantity: 1,
      });
      alert(res.data.message);
    } catch (error) {
      alert("Something went wrong!");
      console.error(error);
    }
  };

  const clearFilter = (filterType) => {
    setFilters({ ...filters, [filterType]: "" });
  };

  const clearAllFilters = () => {
    setFilters({
      color: "",
      brand: "",
      range: "",
      category: "",
      subCategory: "",
    });
  };

  // Check if any filters are active
  const hasActiveFilters = Object.values(filters).some(value => value !== "");

  return (
    <div className="wrapper">
      <div className="mobile-filter-header">
        <button 
          className="mobile-filter-toggle"
          onClick={() => setShowMobileFilters(!showMobileFilters)}
        >
          <i className={`fas ${showMobileFilters ? 'fa-times' : 'fa-filter'}`}></i>
          {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
        
        {hasActiveFilters && (
          <button className="clear-all-btn" onClick={clearAllFilters}>
            Clear All
          </button>
        )}
      </div>

      {hasActiveFilters && (
        <div className="filter-chips">
          {Object.entries(filters).map(([key, value]) => {
            if (value) {
              return (
                <div key={key} className="filter-chip">
                  <span>{key}: {value}</span>
                  <button onClick={() => clearFilter(key)}>
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              );
            }
            return null;
          })}
        </div>
      )}

      <div className="container">
        {/* Sidebar Filters */}
        <aside className={`sidebar ${showMobileFilters ? 'active' : ''}`}>
          <div className="sidebar-header">
            <h2>Shop By</h2>
            <button 
              className="close-sidebar"
              onClick={() => setShowMobileFilters(false)}
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          {/* Category */}
          {/* Category */}
<div className="filter-section">
  <h3 onClick={() => toggleSection("category")}>
    Category{" "}
    <span className="arrow">
      {openSections.category ? "▲" : "▼"}
    </span>
  </h3>
  {openSections.category && (
    <ul>
      {/* Seating */}
      <li>
        <strong>Seating</strong>
      </li>
      <li>
        <input
          type="radio"
          id="cat-occ"
          name="category"
          checked={filters.category === "Occasional Chairs and Accent Chairs"}
          onChange={() =>
            setFilters({ ...filters, category: "Occasional Chairs and Accent Chairs", subCategory: "" })
          }
        />
        <label htmlFor="cat-occ">Occasional & Accent Chairs</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-arm"
          name="category"
          checked={filters.category === "Armchairs and Lounge Chairs"}
          onChange={() =>
            setFilters({ ...filters, category: "Armchairs and Lounge Chairs", subCategory: "" })
          }
        />
        <label htmlFor="cat-arm">Armchairs & Lounge Chairs</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-chaise"
          name="category"
          checked={filters.category === "Chaise Longues"}
          onChange={() =>
            setFilters({ ...filters, category: "Chaise Longues", subCategory: "" })
          }
        />
        <label htmlFor="cat-chaise">Chaise Longues</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-dine"
          name="category"
          checked={filters.category === "Dining Chairs"}
          onChange={() =>
            setFilters({ ...filters, category: "Dining Chairs", subCategory: "" })
          }
        />
        <label htmlFor="cat-dine">Dining Chairs</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-rock"
          name="category"
          checked={filters.category === "Rocking Chairs"}
          onChange={() =>
            setFilters({ ...filters, category: "Rocking Chairs", subCategory: "" })
          }
        />
        <label htmlFor="cat-rock">Rocking Chairs</label>
      </li>

      {/* Sofas */}
      <li><strong>Sofas</strong></li>
      <li>
        <input
          type="radio"
          id="cat-sofa3"
          name="category"
          checked={filters.category === "Sofas/Three Seater Sofas"}
          onChange={() =>
            setFilters({ ...filters, category: "Sofas/Three Seater Sofas", subCategory: "" })
          }
        />
        <label htmlFor="cat-sofa3">Three Seater</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-sofa2"
          name="category"
          checked={filters.category === "Sofas/Two Seater Sofas"}
          onChange={() =>
            setFilters({ ...filters, category: "Sofas/Two Seater Sofas", subCategory: "" })
          }
        />
        <label htmlFor="cat-sofa2">Two Seater</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-sofacorner"
          name="category"
          checked={filters.category === "Sofas/Corner Sofas"}
          onChange={() =>
            setFilters({ ...filters, category: "Sofas/Corner Sofas", subCategory: "" })
          }
        />
        <label htmlFor="cat-sofacorner">Corner Sofas</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-sofamod"
          name="category"
          checked={filters.category === "Sofas/Modular Sofas"}
          onChange={() =>
            setFilters({ ...filters, category: "Sofas/Modular Sofas", subCategory: "" })
          }
        />
        <label htmlFor="cat-sofamod">Modular Sofas</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-sofabed"
          name="category"
          checked={filters.category === "Sofa Beds"}
          onChange={() =>
            setFilters({ ...filters, category: "Sofa Beds", subCategory: "" })
          }
        />
        <label htmlFor="cat-sofabed">Sofa Beds</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-stools"
          name="category"
          checked={filters.category === "Stools"}
          onChange={() =>
            setFilters({ ...filters, category: "Stools", subCategory: "" })
          }
        />
        <label htmlFor="cat-stools">Stools</label>
      </li>

      {/* Tables */}
      <li><strong>Tables</strong></li>
      <li>
        <input
          type="radio"
          id="cat-coffee"
          name="category"
          checked={filters.category === "Coffee"}
          onChange={() =>
            setFilters({ ...filters, category: "Coffee", subCategory: "" })
          }
        />
        <label htmlFor="cat-coffee">Coffee Tables</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-dset"
          name="category"
          checked={filters.category === "Dining Table and Chair Sets"}
          onChange={() =>
            setFilters({ ...filters, category: "Dining Table and Chair Sets", subCategory: "" })
          }
        />
        <label htmlFor="cat-dset">Dining Sets</label>
      </li>

      {/* Bedroom */}
      <li><strong>Bedroom</strong></li>
      <li>
        <input
          type="radio"
          id="cat-side"
          name="category"
          checked={filters.category === "Sideboards"}
          onChange={() =>
            setFilters({ ...filters, category: "Sideboards", subCategory: "" })
          }
        />
        <label htmlFor="cat-side">Sideboards</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-beds"
          name="category"
          checked={filters.category === "Beds"}
          onChange={() =>
            setFilters({ ...filters, category: "Beds", subCategory: "" })
          }
        />
        <label htmlFor="cat-beds">Beds</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-bedside"
          name="category"
          checked={filters.category === "Bedside Tables"}
          onChange={() =>
            setFilters({ ...filters, category: "Bedside Tables", subCategory: "" })
          }
        />
        <label htmlFor="cat-bedside">Bedside Tables</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-dressing"
          name="category"
          checked={filters.category === "Dressing Tables"}
          onChange={() =>
            setFilters({ ...filters, category: "Dressing Tables", subCategory: "" })
          }
        />
        <label htmlFor="cat-dressing">Dressing Tables</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-ward"
          name="category"
          checked={filters.category === "Wardrobes"}
          onChange={() =>
            setFilters({ ...filters, category: "Wardrobes", subCategory: "" })
          }
        />
        <label htmlFor="cat-ward">Wardrobes</label>
      </li>

      {/* More Categories */}
      <li><strong>More Categories</strong></li>
      <li>
        <input
          type="radio"
          id="cat-office"
          name="category"
          checked={filters.category === "Home office and Gaming chairs"}
          onChange={() =>
            setFilters({ ...filters, category: "Home office and Gaming chairs", subCategory: "" })
          }
        />
        <label htmlFor="cat-office">Office & Gaming Chairs</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-storage"
          name="category"
          checked={filters.category === "Storage"}
          onChange={() =>
            setFilters({ ...filters, category: "Storage", subCategory: "" })
          }
        />
        <label htmlFor="cat-storage">Storage Solutions</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-outdoor"
          name="category"
          checked={filters.category === "Outdoor"}
          onChange={() =>
            setFilters({ ...filters, category: "Outdoor", subCategory: "" })
          }
        />
        <label htmlFor="cat-outdoor">Outdoor Furniture</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-decor"
          name="category"
          checked={filters.category === "Decor"}
          onChange={() =>
            setFilters({ ...filters, category: "Decor", subCategory: "" })
          }
        />
        <label htmlFor="cat-decor">Home Decor</label>
      </li>
      <li>
        <input
          type="radio"
          id="cat-lighting"
          name="category"
          checked={filters.category === "Lighting"}
          onChange={() =>
            setFilters({ ...filters, category: "Lighting", subCategory: "" })
          }
        />
        <label htmlFor="cat-lighting">Lighting</label>
      </li>

      {/* Reset */}
      <li>
        <input
          type="radio"
          id="category-all"
          name="category"
          checked={filters.category === ""}
          onChange={() => setFilters({ ...filters, category: "" })}
        />
        <label htmlFor="category-all">All</label>
      </li>
    </ul>
  )}
</div>


          {/* Colour */}
          <div className="filter-section">
            <h3 onClick={() => toggleSection("color")}>
              Colour{" "}
              <span className="arrow">{openSections.color ? "▲" : "▼"}</span>
            </h3>
            {openSections.color && (
              <ul>
                {["Black", "Ivory", "Bamboo"].map((c) => (
                  <li key={c}>
                    <input
                      type="radio"
                      id={`color-${c}`}
                      name="color"
                      checked={filters.color === c}
                      onChange={() => setFilters({ ...filters, color: c })}
                    />
                    <label htmlFor={`color-${c}`}>{c}</label>
                  </li>
                ))}
                <li>
                  <input
                    type="radio"
                    id="color-all"
                    name="color"
                    checked={filters.color === ""}
                    onChange={() => setFilters({ ...filters, color: "" })}
                  />
                  <label htmlFor="color-all">All</label>
                </li>
              </ul>
            )}
          </div>

          {/* Brand */}
          <div className="filter-section">
            <h3 onClick={() => toggleSection("brand")}>
              Brand{" "}
              <span className="arrow">{openSections.brand ? "▲" : "▼"}</span>
            </h3>
            {openSections.brand && (
              <ul>
                {["Interiors by Premier", "Urban Living", "Home Luxe"].map(
                  (b) => (
                    <li key={b}>
                      <input
                        type="radio"
                        id={`brand-${b}`}
                        name="brand"
                        checked={filters.brand === b}
                        onChange={() => setFilters({ ...filters, brand: b })}
                      />
                      <label htmlFor={`brand-${b}`}>{b}</label>
                    </li>
                  )
                )}
                <li>
                  <input
                    type="radio"
                    id="brand-all"
                    name="brand"
                    checked={filters.brand === ""}
                    onChange={() => setFilters({ ...filters, brand: "" })}
                  />
                  <label htmlFor="brand-all">All</label>
                </li>
              </ul>
            )}
          </div>

          {/* Range */}
          <div className="filter-section">
            <h3 onClick={() => toggleSection("range")}>
              Range{" "}
              <span className="arrow">{openSections.range ? "▲" : "▼"}</span>
            </h3>
            {openSections.range && (
              <ul>
                {["Cabra", "Montreal", "Oslo"].map((r) => (
                  <li key={r}>
                    <input
                      type="radio"
                      id={`range-${r}`}
                      name="range"
                      checked={filters.range === r}
                      onChange={() => setFilters({ ...filters, range: r })}
                    />
                    <label htmlFor={`range-${r}`}>{r}</label>
                  </li>
                ))}
                <li>
                  <input
                    type="radio"
                    id="range-all"
                    name="range"
                    checked={filters.range === ""}
                    onChange={() => setFilters({ ...filters, range: "" })}
                  />
                  <label htmlFor="range-all">All</label>
                </li>
              </ul>
            )}
          </div>
        </aside>

        {/* Product Grid */}
        <main className="products">
          <div className="products-header">
            <h2>{filteredProducts.length} Products</h2>
          </div>
          
          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <div className="product-card" key={product._id}>
                  <div className="card-icons">
                    <i
                      className="fas fa-heart card-icon"
                      title="Wishlist"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleAction(
                          "https://modellaliving.onrender.com/api/wishlist/add",
                          product
                        );
                      }}
                    ></i>
                    <i
                      className="fas fa-shopping-cart card-icon"
                      title="Add to Cart"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleAction(
                          "https://modellaliving.onrender.com/api/cart/add",
                          product
                        );
                      }}
                    ></i>
                  </div>

                  <Link to={`/product/${product._id}`}>
                    <img
                      src={`${product.images[0]}`}
                      alt={product.name}
                    />
                    <div className="product-card-content">
                      <h4>{product.name}</h4>
                      <p>
                        SKU: {product.sku} | {product.stock} | Pack Quantity:{" "}
                        {product.quantity}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-products">
              <i className="fas fa-search"></i>
              <p>No products found for the selected filters.</p>
              <button onClick={clearAllFilters}>Clear all filters</button>
            </div>
          )}
        </main>
      </div>
      
      {/* Mobile filter overlay */}
      {showMobileFilters && (
        <div 
          className="mobile-filter-overlay"
          onClick={() => setShowMobileFilters(false)}
        ></div>
      )}
    </div>
  );
}

export default ProductList;