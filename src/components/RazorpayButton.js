import React from 'react';
import axios from 'axios';

const RazorpayButton = ({ amount, items, address, contact }) => {
  const loadScript = (src) =>
    new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handlePayment = async () => {
    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");

    if (!res) {
      alert("Razorpay SDK failed to load.");
      return;
    }

    // Create order on backend
    const { data } = await axios.post("/api/payment/razorpay", { amount });

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY,
      amount: data.amount,
      currency: data.currency,
      name: "KurtizCart",
      description: "Order Payment",
      image: "/logo.png",
      order_id: data.id,
      handler: async function (response) {
        // Handle payment verification here
        await axios.post("/api/payment/verify", {
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });

        // Save order
        await axios.post("/api/order/place", {
          items,
          total: amount,
          address,
          contact,
          shipping: 50,
          discount: 0,
        });

        alert("Payment successful! Order placed.");
      },
      theme: { color: "#3399cc" },
      prefill: {
        name: "Customer",
        email: "customer@example.com",
        contact: contact,
      },
      method: {
        upi: true,
        card: true,
        netbanking: true,
        wallet: true,
      }
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return <button onClick={handlePayment}>Pay Now</button>;
};

export default RazorpayButton;
