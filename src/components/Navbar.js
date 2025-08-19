// src/components/Navbar.js
// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#ffffff',
        borderBottom: '2px solid #e0e0e0',
        fontFamily: 'Times New Roman, serif',
      }}
    >
      {/* Logo and Brand Name */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img
          src="https://foodcosta.com/wp-content/uploads/2022/08/FOOD-COSTA-LOGO1-01.png"
          alt="FoodCosta Logo"
          style={{ height: '120px', marginRight: '30px' }}
        />
        <span
          style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#990000', // Cherry red
          }}
        >
          FoodCosta
        </span>
      </div>

      {/* Navigation Links */}
      <div>
        {[
          ['/', 'Products'],
          ['/login', 'Login'],
          ['/register', 'Register'],
          ['/add-product', 'Add Product'],
          ['/cart', 'Cart'],
          ['/order-summary', 'Order Summary'],
          ['/orders', 'Orders'],
        ].map(([path, label]) => (
          <Link
            key={path}
            to={path}
            style={{
              marginRight: '1.5rem',
              textDecoration: 'none',
              color: '#990000', // Cherry red
              fontWeight: '800',
            }}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
