import React, { useEffect, useState } from 'react';
import axios from 'axios';
import config from '../clientConfig';

const Ledger = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadLedger = async () => {
      try {
        const token = localStorage.getItem('token');

        const { data } = await axios.get(`${config.apiBaseUrl}/api/ledger`, {
          headers: {
            'x-auth-token': token,
          },
        });

        setEntries(data.data || []);
      } catch (err) {
        setError('Failed to load player ledger.');
      } finally {
        setLoading(false);
      }
    };

    loadLedger();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Player Ledger</h2>
      <p className="text-muted">Read-only transaction history</p>

      {loading && <p>Loading ledger...</p>}

      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && entries.length === 0 && (
        <p>No ledger entries found.</p>
      )}

      {!loading && !error && entries.length > 0 && (
        <table className="table table-striped table-bordered mt-3">
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Balance After</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.id}>
                <td>{new Date(entry.created).toLocaleString()}</td>
                <td>{entry.type}</td>
                <td>{entry.description}</td>
                <td>{entry.amount}</td>
                <td>{entry.balanceAfter}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Ledger;