import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

const generateToken = (id,isAdmin) => jwt.sign({ id ,isAdmin}, process.env.JWT_SECRET, { expiresIn: '30d' });

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'User exists' });

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hash });

res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin, // ✅ include admin status
    token: generateToken(user._id, user.isAdmin), // ✅ include admin in token
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: 'Invalid credentials' });

 res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin, // ✅ include admin status
    token: generateToken(user._id, user.isAdmin), // ✅ include admin in token
  });
};

