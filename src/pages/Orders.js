
import React, { useEffect, useState } from 'react';
import axios from '../api/axiosConfig';
function Orders() {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get('/api/orders', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(data);
      } catch (err) {
        console.error('Error fetching orders', err);
      }
    };
    fetchOrders();
  }, [token]);

  return (
    <div>
      <h2>Your Orders</h2>
      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{ border: '1px solid #ddd', margin: '1rem', padding: '1rem' }}
          >
            <p><strong>Order ID:</strong> {order._id}</p>
            <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
            <p><strong>Total:</strong> ₹{order.total}</p>
            <ul>
              {order.items.map((item, idx) => (
                <li key={idx}>
                  {item.product?.name || 'Product'} × {item.qty}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
