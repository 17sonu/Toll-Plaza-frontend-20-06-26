import { useEffect, useState } from 'react';
import api from '../api';
import StatCard from '../components/StatCard';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/dashboard/stats')
      .then(({ data }) => setStats(data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load stats'));
  }, []);

  if (error) return <div className="page error-banner">{error}</div>;
  if (!stats) return <div className="page muted">Loading…</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p className="eyebrow">Live operations summary</p>
      </div>

      <div className="stat-grid">
        <StatCard label="Today's Revenue" value={`₹${stats.todayRevenue}`} accent="#1e7a4c" />
        <StatCard label="Total Revenue" value={`₹${stats.totalRevenue}`} accent="#1f5fa8" />
        <StatCard label="Vehicles Today" value={stats.todayVehicles} accent="#c8861a" />
        <StatCard label="Active Plazas" value={stats.plazaCount} accent="#7a3e9d" />
      </div>

      <div className="panel">
        <h2>Revenue by plaza</h2>
        {stats.revenueByPlaza.length === 0 ? (
          <p className="muted">No transactions recorded yet. Log your first vehicle from New Entry.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Plaza</th>
                <th>Vehicles</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {stats.revenueByPlaza.map((p) => (
                <tr key={p.name}>
                  <td>{p.name}</td>
                  <td>{p.count}</td>
                  <td className="mono">₹{p.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
