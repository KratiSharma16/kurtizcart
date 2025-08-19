import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

export const addToCart = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const { productId, quantity } = req.body;

    const itemIndex = user.cart.findIndex(p => p.product.toString() === productId);
    if (itemIndex > -1) {
      user.cart[itemIndex].quantity += quantity;
    } else {
      user.cart.push({ product: productId, quantity });
    }

    await user.save();
    res.json({ message: 'Added to cart' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('cart.product');
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cart' });
  }
};

export const placeOrder = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('cart.product');

    if (user.cart.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const orderItems = user.cart.map(item => ({
      product: item.product._id,
      quantity: item.quantity
    }));

    const totalAmount = user.cart.reduce(
      (acc, item) => acc + item.product.price * item.quantity, 0
    );

    const order = await Order.create({
      user: user._id,
      orderItems,
      totalAmount
    });

    user.cart = [];
    await user.save();

    res.json({ message: 'Order placed', orderId: order._id });
  } catch (error) {
    res.status(500).json({ message: 'Order failed', error: error.message });
  }
};
