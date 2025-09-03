import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Newsletter from "../Components/Newsletter";
import ShowProduct from "../Product/ShowProduct";
import ProductCarousel from "../Product/Product";

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  const isLoggedIn = Boolean(localStorage.getItem("userId"));

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`https://modellaliving.onrender.com/api/products/${id}`);
        setProduct(res.data);
        setSelectedImage(res.data.images[0]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToWishlist = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) return alert("Please login to add to wishlist");
    await axios.post("https://modellaliving.onrender.com/api/wishlist/add", {
      userId,
      productId: product._id,
    });
    alert("Added to wishlist");
  };

  const addToCart = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) return alert("Please login to add to cart");
    await axios.post("https://modellaliving.onrender.com/api/cart/add", {
      userId,
      productId: product._id,
      quantity: 1,
    });
    alert("Added to cart");
  };

  if (loading) return <div className="p-10">Loading...</div>;
  if (!product) return <div className="p-10">Product not found.</div>;

  return (
<div className="bg-white mt-[100px]">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 p-10">
        {/* Left: Images */}
        <div>
          <img
            src={`${selectedImage}`}
            alt={product.name}
            className="w-full h-auto rounded-xl border shadow"
          />
          <div className="flex mt-4 space-x-3 overflow-x-auto">
            {product.images.map((img, idx) => (
              <img
                key={idx}
                src={`${img}`}
                alt={`Thumbnail ${idx}`}
                className={`w-20 h-20 object-cover rounded-md cursor-pointer border ${
                  selectedImage === img ? "border-black" : "border-gray-300"
                }`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>

          <div className="text-gray-600 text-sm mt-2 space-x-3 flex flex-wrap">
            <span>SKU: {product.sku}</span>
            <span>{product.stock}</span>
            <span>Pack Quantity: {product.quantity}</span>
            <span>
              Range:{" "}
              <a href="#" className="underline text-blue-600">
                View All {product.name.split(" ")[0]}
              </a>
            </span>
          </div>

          <p className="mt-6 text-gray-700">{product.description}</p>

          {!isLoggedIn ? (
            <div className="mt-6 text-sm">
              <p>
                <strong>
                  <Link to="/login" className="underline text-blue-600">
                    Sign in
                  </Link>
                </strong>{" "}
                or{" "}
                <strong>
                  <Link to="/register" className="underline text-blue-600">
                    sign up for a trade account
                  </Link>
                </strong>{" "}
                to view pricing and add to cart.
              </p>
            </div>
          ) : (
            <div className="flex space-x-4 mt-6">
              <button
                onClick={addToWishlist}
                className="px-5 py-2 border rounded-lg hover:bg-gray-100"
              >
                Wishlist
              </button>
              <button
                onClick={addToCart}
                className="px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
              >
                Add to Cart
              </button>
            </div>
          )}

          {/* Collapsible Sections */}
          <div className="mt-8 border-t divide-y">
            {["Description", "Features", "Technical specifications"].map(
              (section, idx) => (
                <details key={idx} className="py-3">
                  <summary className="cursor-pointer font-semibold">
                    {section}
                  </summary>
                  <div className="mt-2 text-gray-600">
                    {section === "Description" && (
                      <p>{product.description}</p>
                    )}
                    {section === "Features" && (
                      <ul className="list-disc ml-6">
                        {[product.feature1, product.feature2, product.feature3, product.feature4, product.feature5].map(
                          (f, i) => f && <li key={i}>{f}</li>
                        )}
                      </ul>
                    )}
                    {section === "Technical specifications" && (
                      <dl className="grid grid-cols-2 gap-x-6 gap-y-2">
                        <dt className="font-medium">SKU:</dt>
                        <dd>{product.sku}</dd>
                        <dt className="font-medium">Brand:</dt>
                        <dd>{product.brand || "Interiors by Premier"}</dd>
                        <dt className="font-medium">Range:</dt>
                        <dd>{product.range || "Montreal"}</dd>
                        <dt className="font-medium">Pack Quantity:</dt>
                        <dd>{product.quantity}</dd>
                        <dt className="font-medium">Stock:</dt>
                        <dd>{product.stock}</dd>
                      </dl>
                    )}
                  </div>
                </details>
              )
            )}
          </div>
        </div>
      </div>
<ProductCarousel/>
      <Newsletter />
    </div>
  );
};

export default ProductPage;
