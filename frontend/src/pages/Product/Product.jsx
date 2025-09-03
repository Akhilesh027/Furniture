import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ProductCarousel = () => {
  const [products, setProducts] = useState([]);
  const [index, setIndex] = useState(0);
  const visible = 4;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://modellaliving.onrender.com/api/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error loading product data:", err);
      }
    };
    fetchProducts();
  }, []);

  const handlePrev = () => {
    setIndex((prev) => (prev - visible + products.length) % products.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + visible) % products.length);
  };

  const getVisibleProducts = () => {
    return [...products, ...products].slice(index, index + visible);
  };

  return (
    <div className="carousel-container px-5 py-10 text-center bg-white">
      <h2 className="carousel-title text-xl md:text-2xl font-bold tracking-wide uppercase border-t border-black pt-10 mb-10">
        LATEST PRODUCTS
      </h2>

      <div className="carousel-wrapper flex items-center justify-center flex-wrap mt-14">
        {/* Prev Arrow */}
        <button
          className="arrow text-3xl md:text-4xl p-2 transition-transform duration-300 hover:scale-110"
          onClick={handlePrev}
        >
          &#8249;
        </button>

        {/* Track */}
        <div className="carousel-track flex overflow-hidden gap-5 md:gap-5 flex-nowrap justify-center w-full max-w-[1000px]">
          {getVisibleProducts().map((product) => (
            <Link to={`/product/${product._id}`} key={product._id}>
              <div className="product-card w-[210px] flex-shrink-0 text-center">
                <img
                  src={`${product.images[0]}`}
                  alt={product.name}
                  className="w-[200px] h-[220px] object-cover transition-opacity duration-300 hover:opacity-20 mx-auto"
                />
                <p className="product-name text-xs md:text-sm font-semibold text-black mt-3">
                  {product.name}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Next Arrow */}
        <button
          className="arrow text-3xl md:text-4xl p-2 transition-transform duration-300 hover:scale-110"
          onClick={handleNext}
        >
          &#8250;
        </button>
      </div>

      {/* Responsive tweaks */}
      <style>
        {`
          @media (max-width: 768px) {
            .carousel-wrapper { flex-direction: column; }
            .carousel-track { flex-wrap: wrap; justify-content: center; gap: 4; }
            .product-card { width: 45%; }
            .product-card img { width: 100%; height: auto; }
          }
          @media (max-width: 480px) {
            .carousel-container { padding: 5 2.5rem; }
            .carousel-title { font-size: 1rem; padding-top: 5; margin-bottom: 5; }
            .carousel-wrapper { margin-top: 7.5; }
            .arrow { font-size: 1.5rem; }
            .product-card { width: 90%; }
            .carousel-track { gap: 3; }
          }
        `}
      </style>
    </div>
  );
};

export default ProductCarousel;
