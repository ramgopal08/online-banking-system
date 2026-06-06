import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/account/transactions', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setTransactions(res.data);
      } catch {
        setError('Failed to load transactions');
      }
    };
    fetch();
  }, []);

  const colorMap = { TRANSFER: '#ea4335', RECHARGE: '#fbbc04', DEPOSIT: '#34a853' };

  return (
    <div style={{ maxWidth: '700px', margin: '40px auto', padding: '20px' }}>
      <h2>Transaction History</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {transactions.length === 0 ? (
        <p style={{ color: '#888' }}>No transactions yet.</p>
      ) : (
        transactions.map(txn => (
          <div key={txn.id} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '16px', borderBottom: '1px solid #eee'
          }}>
            <div>
              <p style={{ margin: 0, fontWeight: 'bold' }}>{txn.description}</p>
              <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>{new Date(txn.createdAt).toLocaleString()}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, fontWeight: 'bold', color: colorMap[txn.type] || '#333' }}>
                -₹{Number(txn.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
              <span style={{ fontSize: '11px', background: '#eee', borderRadius: '4px', padding: '2px 6px' }}>{txn.type}</span>
            </div>
          </div>
        ))
      )}
      <button onClick={() => navigate('/')} style={{ marginTop: '20px', padding: '10px 24px', background: '#1a73e8', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default Transactions;
