import express from 'express';
import {
  getProducts,
  getProduct,
  createProduct,
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProduct);

// ✅ POST /api/products (admin only)
router.post('/', protect, admin, createProduct);

export default router;

