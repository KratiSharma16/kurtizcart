import React, { useState } from 'react';
import axios from '../api/axiosConfig'; // Axios baseURL = http://localhost:5000/api

function AddProduct() {
  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: '',
    stock: ''
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const res = await axios.post('/products', product); // POST to /api/products
      setMessage('✅ Product added successfully!');
      setProduct({ name: '', description: '', price: '', category: '', image: '', stock: '' });
    } catch (error) {
      console.error('Product Add Error:', error);
      if (error.response) {
        setMessage(`❌ ${error.response.data.message || 'Failed to add product'}`);
      } else {
        setMessage('❌ Server error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
        />
        <br />
        <textarea
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          required
        />
        <br />
        <input
          name="price"
          type="number"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
        />
        <br />
        <input
          name="category"
          placeholder="Category"
          value={product.category}
          onChange={handleChange}
          required
        />
        <br />
        <input
          name="image"
          placeholder="Image URL"
          value={product.image}
          onChange={handleChange}
          required
        />
        <br />
        <input
          name="stock"
          type="number"
          placeholder="Stock"
          value={product.stock}
          onChange={handleChange}
          required
        />
        <br />
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Product'}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default AddProduct;
