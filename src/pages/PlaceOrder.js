import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axiosConfig';

function PlaceOrder() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const { data } = await axios.get('/api/cart', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCartItems(data);
      } catch (err) {
        console.error('Error fetching cart:', err);
      }
    };
    fetchCart();
  }, [token]);

  const total = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const placeOrderHandler = async () => {
    try {
      await axios.post('/api/orders', {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('Order Placed!');
      navigate('/orders');
    } catch (err) {
      console.error('Error placing order:', err);
      alert('Failed to place order');
    }
  };

  return (
    <div>
      <h2>Your Cart</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item._id}>
            {item.product.name} - ₹{item.product.price} × {item.quantity}
          </li>
        ))}
      </ul>
      <p><strong>Total: ₹{total}</strong></p>
      <button onClick={placeOrderHandler}>Place Order</button>
    </div>
  );
}

export default PlaceOrder;
