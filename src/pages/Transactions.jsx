import { useEffect, useState } from 'react';
import api from '../api';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState('');

  const loadTransactions = (query = '') => {
    api
      .get('/transactions', { params: query ? { search: query } : {} })
      .then(({ data }) => setTransactions(data));
  };

  useEffect(() => loadTransactions(), []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadTransactions(search);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Transactions</h1>
        <p className="eyebrow">Most recent 200 toll entries</p>
      </div>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          placeholder="Search by vehicle number…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
        {search && (
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setSearch('');
              loadTransactions('');
            }}
          >
            Clear
          </button>
        )}
      </form>

      <div className="panel">
        <table>
          <thead>
            <tr>
              <th>Date &amp; time</th>
              <th>Vehicle no.</th>
              <th>Type</th>
              <th>Plaza</th>
              <th>Payment</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t._id}>
                <td>{new Date(t.createdAt).toLocaleString()}</td>
                <td className="mono">{t.vehicleNumber}</td>
                <td>{t.vehicleType}</td>
                <td>{t.plaza?.name || '—'}</td>
                <td>
                  <span className="rate-pill">{t.paymentMode}</span>
                </td>
                <td className="mono">₹{t.amount}</td>
              </tr>
            ))}
            {transactions.length === 0 && (
              <tr>
                <td colSpan="6" className="muted">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
