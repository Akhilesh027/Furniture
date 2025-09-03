import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ProductList = ({ onEdit }) => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('https://modellaliving.onrender.com/api/products');
      setProducts(res.data);
    } catch (error) {
      console.error('Error fetching products:', error);
      alert('Failed to fetch products');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:5500/api/products/${id}`);
        setProducts(products.filter(p => p._id !== id));
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Failed to delete product');
      }
    }
  };

  return (
    <div className='admin-orders-page'>
      <h2>Product List</h2>
      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>SKU</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Color</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p._id}>
                <td>
                  {p.images && p.images.length > 0 ? (
                    <img
                      src={`${p.images[0]}`}
                      alt="Product"
                      width="60"
                      height="60"
                      style={{ objectFit: 'cover', borderRadius: '4px' }}
                    />
                  ) : (
                    <span>No Image</span>
                  )}
                </td>
                <td>{p.name}</td>
                <td>{p.sku}</td>
                <td>₹{p.price.toFixed(2)}</td>
                <td>{p.stock}</td>
                <td>{p.color || '-'}</td>
                <td>
                  <button onClick={() => onEdit(p)}>Edit</button>
                  <button onClick={() => handleDelete(p._id)} style={{ marginLeft: '8px' }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      
    </div>

  );
};

export default ProductList;
