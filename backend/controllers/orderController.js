import Order from '../models/Order.js';
import User from '../models/User.js';

export const placeOrder = async (req, res) => {
  const user = await User.findById(req.user.id).populate('cart.product');
  if (!user.cart.length) return res.status(400).json({ message: 'Cart is empty' });

  const orderItems = user.cart.map(item => ({
    product: item.product._id,
    name: item.product.name,
    price: item.product.price,
    quantity: item.quantity,
  }));

  const totalPrice = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = new Order({
    user: req.user.id,
    orderItems,
    totalPrice,
  });

  await order.save();
  user.cart = [];
  await user.save();

  res.status(201).json(order);
};

export const getOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate('orderItems.product');
  res.json(orders);
};
