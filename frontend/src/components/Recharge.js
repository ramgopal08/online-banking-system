import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Recharge() {
  const [form, setForm] = useState({ phoneNumber: '', amount: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/account/recharge', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('Recharge successful!');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Recharge failed');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '60px auto', padding: '32px', border: '1px solid #ddd', borderRadius: '12px' }}>
      <h2>Mobile Recharge</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Phone Number</label>
          <input type="tel" value={form.phoneNumber} onChange={e => setForm({ ...form, phoneNumber: e.target.value })} required
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Recharge Amount (₹)</label>
          <input type="number" min="10" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
        </div>
        <button type="submit" style={{ width: '100%', padding: '12px', background: '#fbbc04', color: '#333', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
          Recharge
        </button>
      </form>
      <button onClick={() => navigate('/')} style={{ width: '100%', marginTop: '12px', padding: '10px', background: '#eee', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
        Back
      </button>
    </div>
  );
}

export default Recharge;
