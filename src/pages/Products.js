// Products.js
import React, { useEffect, useState } from 'react';
import axios from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

function Products() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('/products');
        setProducts(res.data);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products');
      }
    };

    fetchProducts();
  }, []);

  const addToCart = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login first');
        return;
      }

      await axios.post(
        '/cart',
        { productId, quantity: 1 },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert('Product added to cart!');
      navigate('/cart');
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Failed to add to cart');
    }
  };

  return (
    <div style={{ backgroundColor: '#a71930', minHeight: '100vh', paddingBottom: '40px' }}>
      {/* Navbar */}
      <div
        style={{
          backgroundColor: '#fff',
          padding: '15px 30px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: 'Times New Roman, serif',
        }}
      >
        
        <h1 style={{ color: '#990000', margin: 0 }}>Welcome Foodies</h1>
      </div>

      {/* Heading */}
      <h2 style={{ color: '#fff', textAlign: 'center', margin: '20px 0', fontFamily: 'Times New Roman' }}>
        All Products
      </h2>

      {error && <p style={{ color: 'yellow', textAlign: 'center' }}>{error}</p>}

      {/* Product Cards */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '20px',
          padding: '0 20px',
        }}
      >
        {products.map((product) => (
          <div
            key={product._id}
            style={{
              backgroundColor: '#fff',
              borderRadius: '10px',
              padding: '15px',
              width: '220px',
              boxShadow: '0 0 10px rgba(0,0,0,0.1)',
            }}
          >
            <img
              src={product.image || 'https://via.placeholder.com/200'}
              alt={product.name}
              style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '6px' }}
            />
            <h3 style={{ fontSize: '18px', margin: '10px 0' }}>{product.name}</h3>
            <p>{product.description}</p>
            <p><strong>₹{product.price}</strong></p>
            <p>Category: {product.category}</p>
            <p>Stock: {product.stock}</p>
            <button
              onClick={() => addToCart(product._id)}
              style={{
                backgroundColor: '#fff',
                color: '#000',
                padding: '8px 12px',
                border: '1px solid #000',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
