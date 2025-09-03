import React, { useState } from 'react';
import ProductList from '../pages/ListProduct';
import ProductForm from '../pages/ProductForm';

const AdminProductsPage = () => {
  const [editingProduct, setEditingProduct] = useState(null);
  const [refreshToggle, setRefreshToggle] = useState(false); // to trigger refresh in ProductList

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const handleSave = () => {
    setEditingProduct(null);
    setRefreshToggle(prev => !prev);
  };

  const handleCancel = () => {
    setEditingProduct(null);
  };

  return (
    <div style={{ padding: '20px' }}>
      {editingProduct ? (
        <ProductForm
          productToEdit={editingProduct}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      ) : (
        <>
         <button 
  onClick={() => setEditingProduct({})} 
  className="btn-primary"
>
  Add New Product
</button>

          <ProductList key={refreshToggle} onEdit={handleEdit} />
        </>
      )}
    </div>
  );
};

export default AdminProductsPage;
