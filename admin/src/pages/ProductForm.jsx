import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProductForm = ({ productToEdit, onSave, onCancel }) => {
  const [product, setProduct] = useState({
    name: '',
    sku: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    color: '',
  });

  const [images, setImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (productToEdit) {
      setProduct(productToEdit);
      if (productToEdit.images && productToEdit.images.length > 0) {
        setExistingImages(productToEdit.images);
      }
    } else {
      // Reset form when adding a new product
      resetForm();
    }
  }, [productToEdit]);

  const handleChange = e => {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    
    // Validate file types and sizes
    const validFiles = files.filter(file => {
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} is not an image file`);
        return false;
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        alert(`${file.name} is too large (max 5MB)`);
        return false;
      }
      return true;
    });
    
    setImages(prev => [...prev, ...validFiles]);

    // Generate preview URLs
    const newPreviewUrls = validFiles.map(file => URL.createObjectURL(file));
    setPreviewUrls(prev => [...prev, ...newPreviewUrls]);
  };

  const removeNewImage = (index) => {
    const updatedImages = [...images];
    const updatedPreviews = [...previewUrls];
    
    // Revoke the object URL to avoid memory leaks
    URL.revokeObjectURL(updatedPreviews[index]);
    
    updatedImages.splice(index, 1);
    updatedPreviews.splice(index, 1);
    
    setImages(updatedImages);
    setPreviewUrls(updatedPreviews);
  };

  const removeExistingImage = (index) => {
    // Only allow removing existing images in edit mode
    if (productToEdit) {
      setExistingImages(prev => prev.filter((_, i) => i !== index));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!product.name.trim()) newErrors.name = 'Product name is required';
    if (!product.sku.trim()) newErrors.sku = 'SKU is required';
    if (!product.price || product.price <= 0) newErrors.price = 'Valid price is required';
    if (!product.stock || product.stock < 0) newErrors.stock = 'Valid stock quantity is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async e => {
  e.preventDefault();
  
  if (!validateForm()) return;
  
  setIsSubmitting(true);
  
  try {
    const formData = new FormData();

    // Append all product fields
    for (const key in product) {
      formData.append(key, product[key]);
    }

    // Append all new images
    images.forEach((image) => {
      formData.append('images', image);
    });
    
    // Append existing images that haven't been removed
    if (productToEdit) {
      existingImages.forEach((image) => {
        formData.append('existingImages', image);
      });
    }

    if (productToEdit && productToEdit._id) {
      await axios.put(
        `http://localhost:5500/api/admin/products/${productToEdit._id}`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      alert('Product updated successfully');
    } else {
      await axios.post(
        'http://localhost:5500/api/products',
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      alert('Product added successfully');
    }
    
    onSave();
    resetForm();
  } catch (error) {
    console.error('Error saving product:', error);
    alert(error.response?.data?.message || 'Failed to save product');
  } finally {
    setIsSubmitting(false);
  }
};

  const resetForm = () => {
    setProduct({
      name: '',
      sku: '',
      description: '',
      price: '',
      category: '',
      stock: '',
      color: '',
    });
    setImages([]);
    setPreviewUrls([]);
    setExistingImages([]);
    setErrors({});
  };

  return (
    <div style={{
      padding: '20px',
      maxWidth: '800px',
      margin: '0 auto',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
    }}>
      <h2 style={{ marginBottom: '20px', color: '#333', fontWeight: '600' }}>
        {productToEdit ? 'Edit Product' : 'Add New Product'}
      </h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', gap: '20px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: '500', marginBottom: '5px', color: '#555' }}>
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              style={{
                padding: '10px',
                border: errors.name ? '1px solid #e74c3c' : '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
            {errors.name && <span style={{ color: '#e74c3c', fontSize: '12px', marginTop: '5px' }}>{errors.name}</span>}
          </div>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: '500', marginBottom: '5px', color: '#555' }}>
              SKU *
            </label>
            <input
              type="text"
              name="sku"
              value={product.sku}
              onChange={handleChange}
              style={{
                padding: '10px',
                border: errors.sku ? '1px solid #e74c3c' : '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
            {errors.sku && <span style={{ color: '#e74c3c', fontSize: '12px', marginTop: '5px' }}>{errors.sku}</span>}
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label style={{ fontWeight: '500', marginBottom: '5px', color: '#555' }}>
            Description
          </label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            rows="3"
            style={{
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '20px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: '500', marginBottom: '5px', color: '#555' }}>
              Price ($) *
            </label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              step="0.01"
              min="0"
              style={{
                padding: '10px',
                border: errors.price ? '1px solid #e74c3c' : '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
            {errors.price && <span style={{ color: '#e74c3c', fontSize: '12px', marginTop: '5px' }}>{errors.price}</span>}
          </div>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: '500', marginBottom: '5px', color: '#555' }}>
              Stock Quantity *
            </label>
            <input
              type="number"
              name="stock"
              value={product.stock}
              onChange={handleChange}
              min="0"
              style={{
                padding: '10px',
                border: errors.stock ? '1px solid #e74c3c' : '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
            {errors.stock && <span style={{ color: '#e74c3c', fontSize: '12px', marginTop: '5px' }}>{errors.stock}</span>}
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '20px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
  <label style={{ fontWeight: '500', marginBottom: '5px', color: '#555' }}>
    Category
  </label>
  <select
    name="category"
    value={product.category}
    onChange={handleChange}
    style={{
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '14px'
    }}
  >
    <option value="">-- Select Category --</option>
    
    {/* Seating */}
    <optgroup label="Seating">
      <option value="Occasional Chairs and Accent Chairs">Occasional & Accent Chairs</option>
      <option value="Armchairs and Lounge Chairs">Armchairs & Lounge Chairs</option>
      <option value="Chaise Longues">Chaise Longues</option>
      <option value="Dining Chairs">Dining Chairs</option>
      <option value="Rocking Chairs">Rocking Chairs</option>
      <option value="Sofas/Three Seater Sofas">Sofas - Three Seater</option>
      <option value="Sofas/Two Seater Sofas">Sofas - Two Seater</option>
      <option value="Sofas/Corner Sofas">Sofas - Corner Sofas</option>
      <option value="Sofas/Modular Sofas">Sofas - Modular Sofas</option>
      <option value="Sofa Beds">Sofa Beds</option>
      <option value="Stools">Stools</option>
    </optgroup>

    {/* Tables */}
    <optgroup label="Tables">
      <option value="Coffee">Coffee Tables</option>
      <option value="Dining Table and Chair Sets">Dining Sets</option>
    </optgroup>

    {/* Bedroom */}
    <optgroup label="Bedroom">
      <option value="Sideboards">Sideboards</option>
      <option value="Beds">Beds</option>
      <option value="Bedside Tables">Bedside Tables</option>
      <option value="Dressing Tables">Dressing Tables</option>
      <option value="Wardrobes">Wardrobes</option>
    </optgroup>

    {/* More Categories */}
    <optgroup label="More Categories">
      <option value="Home office and Gaming chairs">Office & Gaming Chairs</option>
      <option value="Storage">Storage Solutions</option>
      <option value="Outdoor">Outdoor Furniture</option>
      <option value="Decor">Home Decor</option>
      <option value="Lighting">Lighting</option>
    </optgroup>
  </select>
</div>

          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: '500', marginBottom: '5px', color: '#555' }}>
              Color
            </label>
            <input
              type="text"
              name="color"
              value={product.color}
              onChange={handleChange}
              style={{
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label style={{ fontWeight: '500', marginBottom: '5px', color: '#555' }}>
            Product Images
          </label>
          <p style={{ fontSize: '12px', color: '#777', margin: '5px 0' }}>
            You can select multiple images. Maximum file size: 5MB each.
          </p>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
          />
          
          {(existingImages.length > 0 || previewUrls.length > 0) && (
            <div style={{ marginTop: '15px' }}>
              <p>Image Previews:</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
                {existingImages.map((image, idx) => (
                  <div key={`existing-${idx}`} style={{
                    position: 'relative',
                    width: '100px',
                    height: '100px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <img 
                      src={`http://localhost:5500${image}`} 
                      alt={`existing-${idx}`} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    {productToEdit && (
                      <button 
                        type="button" 
                        onClick={() => removeExistingImage(idx)}
                        style={{
                          position: 'absolute',
                          top: '5px',
                          right: '5px',
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          backgroundColor: '#e74c3c',
                          color: 'white',
                          border: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          fontSize: '14px',
                          lineHeight: '1'
                        }}
                      >
                        ×
                      </button>
                    )}
                    <span style={{
                      position: 'absolute',
                      bottom: '0',
                      left: '0',
                      right: '0',
                      backgroundColor: 'rgba(0, 0, 0, 0.6)',
                      color: 'white',
                      fontSize: '10px',
                      textAlign: 'center',
                      padding: '2px'
                    }}>
                      Existing
                    </span>
                  </div>
                ))}
                
                {previewUrls.map((url, idx) => (
                  <div key={`new-${idx}`} style={{
                    position: 'relative',
                    width: '100px',
                    height: '100px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <img 
                      src={url} 
                      alt={`preview-${idx}`} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <button 
                      type="button" 
                      onClick={() => removeNewImage(idx)}
                      style={{
                        position: 'absolute',
                        top: '5px',
                        right: '5px',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        backgroundColor: '#e74c3c',
                        color: 'white',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        fontSize: '14px',
                        lineHeight: '1'
                      }}
                    >
                      ×
                    </button>
                    <span style={{
                      position: 'absolute',
                      bottom: '0',
                      left: '0',
                      right: '0',
                      backgroundColor: 'rgba(0, 0, 0, 0.6)',
                      color: 'white',
                      fontSize: '10px',
                      textAlign: 'center',
                      padding: '2px'
                    }}>
                      New
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button 
            type="submit" 
            disabled={isSubmitting}
            style={{
              padding: '10px 20px',
              border: 'none',
              borderRadius: '4px',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              fontWeight: '500',
              backgroundColor: isSubmitting ? '#a0c0e8' : '#4a90e2',
              color: 'white'
            }}
          >
            {isSubmitting ? 'Processing...' : (productToEdit ? 'Update Product' : 'Add Product')}
          </button>
          <button 
            type="button" 
            onClick={onCancel}
            style={{
              padding: '10px 20px',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500',
              backgroundColor: '#f0f0f0',
              color: '#555'
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;