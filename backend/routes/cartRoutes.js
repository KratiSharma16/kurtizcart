// routes/cartRoutes.js
import express from 'express';
import { addToCart, getCart, placeOrder } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, addToCart)  // Add to Cart
  .get(protect, getCart);    // View Cart

router.route('/place-order').post(protect, placeOrder); // Place Order

export default router;
