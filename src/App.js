
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Products from './pages/Products'; // ✅ updated
import ProductDetail from './pages/ProductDetail';
import AddProduct from './pages/AddProduct';
import PlaceOrder from './pages/PlaceOrder'; // ✅ updated
import Orders from './pages/Orders';         // ✅ updated
import Cart from './pages/Cart'; 
import OrderSummary from './pages/OrderSummary';
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Products />} />                    {/* ✅ updated */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/placeorder" element={<PlaceOrder />} />  {/* ✅ updated */}
        <Route path="/orders" element={<Orders/>} />          {/* ✅ updated */}
        <Route path="/order-summary" element={<OrderSummary />} />
        <Route path="/cart" element={<Cart />} />     
         </Routes>
    </>
  );
}

export default App;
