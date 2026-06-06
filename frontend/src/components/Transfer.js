import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Transfer() {
  const [form, setForm] = useState({ toAccount: '', amount: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/account/transfer', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('Transfer successful!');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Transfer failed');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '60px auto', padding: '32px', border: '1px solid #ddd', borderRadius: '12px' }}>
      <h2>Fund Transfer</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Recipient Account Number</label>
          <input value={form.toAccount} onChange={e => setForm({ ...form, toAccount: e.target.value })} required
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Amount (₹)</label>
          <input type="number" min="1" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
        </div>
        <button type="submit" style={{ width: '100%', padding: '12px', background: '#1a73e8', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer' }}>
          Transfer
        </button>
      </form>
      <button onClick={() => navigate('/')} style={{ width: '100%', marginTop: '12px', padding: '10px', background: '#eee', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
        Back
      </button>
    </div>
  );
}

export default Transfer;
