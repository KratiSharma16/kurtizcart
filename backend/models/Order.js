import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [],
  total: Number,
  address: String,
  contact: String,
  shippingFee: Number,
  discount: Number,
  status: { type: String, default: "Pending" },
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
export default Order;


