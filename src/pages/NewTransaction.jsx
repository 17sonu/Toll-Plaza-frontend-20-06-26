import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const NewTransaction = () => {
  const [plazas, setPlazas] = useState([]);
  const [form, setForm] = useState({
    plazaId: '',
    vehicleNumber: '',
    vehicleType: '',
    paymentMode: 'FASTag',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/plazas').then(({ data }) => setPlazas(data));
  }, []);

  const selectedPlaza = plazas.find((p) => p._id === form.plazaId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const { data } = await api.post('/transactions', form);
      setSuccess(`Logged ${data.vehicleNumber} — charged ₹${data.amount} via ${data.paymentMode}`);
      setForm((f) => ({ ...f, vehicleNumber: '', vehicleType: '' }));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to record transaction');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>New Toll Entry</h1>
        <p className="eyebrow">Log a vehicle passing through a plaza</p>
      </div>

      <div className="panel narrow">
        {error && <div className="error-banner">{error}</div>}
        {success && <div className="success-banner">{success}</div>}
        {plazas.length === 0 ? (
          <p className="muted">No plazas configured yet. Add one from the Plazas tab first.</p>
        ) : (
          <form className="form-grid" onSubmit={handleSubmit}>
            <label>
              Toll plaza
              <select
                value={form.plazaId}
                onChange={(e) => setForm((f) => ({ ...f, plazaId: e.target.value, vehicleType: '' }))}
                required
              >
                <option value="">Select plaza</option>
                {plazas.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Vehicle number
              <input
                value={form.vehicleNumber}
                onChange={(e) => setForm((f) => ({ ...f, vehicleNumber: e.target.value }))}
                placeholder="WB12AB1234"
                required
              />
            </label>

            <label>
              Vehicle type
              <select
                value={form.vehicleType}
                onChange={(e) => setForm((f) => ({ ...f, vehicleType: e.target.value }))}
                required
                disabled={!selectedPlaza}
              >
                <option value="">Select type</option>
                {selectedPlaza?.rates.map((r) => (
                  <option key={r.vehicleType} value={r.vehicleType}>
                    {r.vehicleType} (₹{r.rate})
                  </option>
                ))}
              </select>
            </label>

            <label>
              Payment mode
              <select
                value={form.paymentMode}
                onChange={(e) => setForm((f) => ({ ...f, paymentMode: e.target.value }))}
              >
                <option>FASTag</option>
                <option>Cash</option>
                <option>Card</option>
                <option>UPI</option>
              </select>
            </label>

            <div className="form-actions">
              <button type="submit">Record entry</button>
              <button type="button" className="secondary" onClick={() => navigate('/transactions')}>
                View transactions
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default NewTransaction;
