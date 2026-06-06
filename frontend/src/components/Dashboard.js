import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [balance, setBalance] = useState(null);
  const [user, setUser] = useState({});
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('/api/account/balance', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBalance(response.data.balance);
        setUser(response.data);
      } catch (err) {
        setError('Failed to fetch balance');
      }
    };
    fetchBalance();
  }, []);

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px' }}>
      <h2>Welcome, {user.fullName || 'User'}</h2>
      <p style={{ color: '#666' }}>Account: {user.accountNumber}</p>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{
        background: '#1a73e8', color: '#fff',
        borderRadius: '12px', padding: '32px',
        marginBottom: '32px', textAlign: 'center'
      }}>
        <p style={{ margin: 0, fontSize: '14px', opacity: 0.8 }}>Available Balance</p>
        <h1 style={{ margin: '8px 0', fontSize: '48px' }}>
          ₹{balance !== null ? Number(balance).toLocaleString('en-IN', { minimumFractionDigits: 2 }) : '...'}
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {[
          { label: 'Transfer', path: '/transfer', color: '#34a853' },
          { label: 'Recharge', path: '/recharge', color: '#fbbc04' },
          { label: 'History', path: '/transactions', color: '#ea4335' },
        ].map(({ label, path, color }) => (
          <button key={path} onClick={() => navigate(path)} style={{
            padding: '20px', borderRadius: '8px',
            border: 'none', background: color,
            color: '#fff', fontSize: '16px',
            fontWeight: 'bold', cursor: 'pointer'
          }}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
