import React from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav style={{ background: '#1a73e8', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h3 style={{ color: '#fff', margin: 0, cursor: 'pointer' }} onClick={() => navigate('/')}>
        🏦 Banking App
      </h3>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <span style={{ color: '#fff', fontSize: '14px' }}>Hello, {username}</span>
        <button onClick={logout} style={{ padding: '6px 14px', background: '#fff', color: '#1a73e8', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
