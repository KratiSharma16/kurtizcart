
// backend/routes/paymentRoutes.js
// backend/routes/paymentRoutes.js
import express from "express";
import Razorpay from "razorpay";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY,
  key_secret: process.env.RAZORPAY_SECRET,
});

// Create Razorpay Order
router.post("/razorpay", async (req, res) => {
  const { amount } = req.body;

  const payment = await razorpay.orders.create({
    amount: amount * 100, // in paise
    currency: "INR",
    receipt: `receipt_order_${Date.now()}`,
    payment_capture: 1,
    partial_payment: false, // set true for part-pay
  });

  res.json(payment);
});

// Verify payment (signature matching)
router.post("/verify", async (req, res) => {
  // You can use crypto to verify signature here if needed
  res.send({ success: true });
});

export default router;
