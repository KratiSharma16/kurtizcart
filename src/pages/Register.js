import React, { useState } from 'react';
import axios from '../api/axiosConfig'; // custom axios instance

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(''); // For success/error messages

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('/users/register', { name, email, password });
      setMessage('✅ Registration successful!');
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setMessage(`❌ ${error.response.data.message}`); // e.g., "User exists"
      } else {
        setMessage('❌ Something went wrong. Please try again.');
        console.error('Registration Error:', error);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        required
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <button type="submit">Register</button>

      {message && <p style={{ marginTop: '10px' }}>{message}</p>}
    </form>
  );
}

export default Register;
