import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const OrderSummary = () => {
  const location = useLocation();
  const { shippingDetails, cart, totalAmount = 0 } = location.state || {};

  useEffect(() => {
    if (!window.Razorpay) {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  if (!shippingDetails || !cart) return <p>Loading order summary...</p>;

  const handleRazorpayPayment = () => {
    if (typeof window.Razorpay === 'undefined') {
      alert('Razorpay SDK not loaded yet. Please try again in a moment.');
      return;
    }

    const options = {
      key: 'rzp_test_pFcFQQCvz5efgu', // ✅ Replace with your key
      amount: totalAmount * 100,
      currency: 'INR',
      name: 'KurtizCart',
      description: 'Order Payment',
      image: 'https://your-logo-url.com/logo.png',
      handler: function (response) {
        alert('Payment successful! Razorpay Payment ID: ' + response.razorpay_payment_id);
      },
      prefill: {
        name: shippingDetails.firstname,
        contact: shippingDetails.mobile,
      },
      notes: {
        address: shippingDetails.address,
      },
      theme: {
        color: '#3399cc',
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleUPIPayment = () => {
    if (typeof window.Razorpay === 'undefined') {
      alert('Razorpay SDK not loaded yet. Please try again in a moment.');
      return;
    }

    const options = {
      key: 'rzp_test_pFcFQQCvz5efgu',
      amount: totalAmount * 100,
      currency: 'INR',
      name: 'KurtizCart',
      description: 'Pay via UPI',
      image: 'https://your-logo-url.com/logo.png',
      handler: function (response) {
        alert('UPI Payment successful! ID: ' + response.razorpay_payment_id);
      },
      prefill: {
        name: shippingDetails.firstname,
        contact: shippingDetails.mobile,
      },
      method: {
        upi: true,
        card: false,
        netbanking: false,
        wallet: false,
      },
      theme: {
        color: '#f37254',
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const buttonStyle = {
    marginTop: '10px',
    marginRight: '10px',
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer',
  };

  return (
    <div>
      <h2>Order Summary</h2>
      <p><strong>Name:</strong> {shippingDetails.firstname}</p>
      <p><strong>Address:</strong> {shippingDetails.address}</p>
      <p><strong>Pincode:</strong> {shippingDetails.pincode}</p>
      <p><strong>Mobile:</strong> {shippingDetails.mobile}</p>
      <p><strong>Total:</strong> ₹{totalAmount}</p>

      <h3>Items:</h3>
      {cart.map((item, index) => (
        <div key={index}>
          {item.product.name} - {item.quantity} × ₹{item.product.price}
        </div>
      ))}

      <br />
      <button onClick={handleRazorpayPayment} style={buttonStyle}>Pay with Razorpay</button>
      <button onClick={handleUPIPayment} style={buttonStyle}>Pay via UPI QR</button>
    </div>
  );
};

export default OrderSummary;
