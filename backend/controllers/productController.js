// backend/controllers/productController.js
import Product from '../models/Product.js';

// GET /api/products - Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// GET /api/products/:id - Get a product by ID
export const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// POST /api/products - Create a new product (Admin only)
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, image, stock } = req.body;

    const newProduct = new Product({
      name,
      description,
      price,
      category,
      image,
      stock,
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error('Create Product Error:', error.message);
    res.status(500).json({ message: 'Failed to add product' });
  }
};