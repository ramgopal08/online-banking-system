import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [form, setForm] = useState({ username: '', password: '', email: '', fullName: '', phoneNumber: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/register', form);
      localStorage.setItem('token', res.data.token);
      setSuccess(`Account created! Your account number: ${res.data.accountNumber}`);
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  const fields = [
    { key: 'fullName', label: 'Full Name' },
    { key: 'username', label: 'Username' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'phoneNumber', label: 'Phone Number', type: 'tel' },
    { key: 'password', label: 'Password', type: 'password' },
  ];

  return (
    <div style={{ maxWidth: '400px', margin: '60px auto', padding: '32px', border: '1px solid #ddd', borderRadius: '12px' }}>
      <h2 style={{ textAlign: 'center' }}>Create Account</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}
      <form onSubmit={handleSubmit}>
        {fields.map(({ key, label, type = 'text' }) => (
          <div key={key} style={{ marginBottom: '14px' }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>{label}</label>
            <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} required
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
          </div>
        ))}
        <button type="submit" style={{ width: '100%', padding: '12px', background: '#34a853', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer' }}>
          Register
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '12px' }}>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}

export default Register;
