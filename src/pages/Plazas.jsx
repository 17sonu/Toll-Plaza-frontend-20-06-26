import { useEffect, useState } from 'react';
import api from '../api';

const VEHICLE_TYPES = ['Two-Wheeler', 'Car', 'Bus', 'Truck'];

const emptyForm = {
  name: '',
  location: '',
  rates: VEHICLE_TYPES.map((vehicleType) => ({ vehicleType, rate: '' })),
};

const Plazas = () => {
  const [plazas, setPlazas] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const loadPlazas = () => {
    api.get('/plazas').then(({ data }) => setPlazas(data));
  };

  useEffect(loadPlazas, []);

  const handleRateChange = (vehicleType, value) => {
    setForm((f) => ({
      ...f,
      rates: f.rates.map((r) => (r.vehicleType === vehicleType ? { ...r, rate: value } : r)),
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = {
      name: form.name,
      location: form.location,
      rates: form.rates.map((r) => ({ vehicleType: r.vehicleType, rate: Number(r.rate) || 0 })),
    };
    try {
      if (editingId) {
        await api.put(`/plazas/${editingId}`, payload);
      } else {
        await api.post('/plazas', payload);
      }
      resetForm();
      loadPlazas();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save plaza');
    }
  };

  const handleEdit = (plaza) => {
    setEditingId(plaza._id);
    setForm({
      name: plaza.name,
      location: plaza.location,
      rates: VEHICLE_TYPES.map((vehicleType) => {
        const existing = plaza.rates.find((r) => r.vehicleType === vehicleType);
        return { vehicleType, rate: existing ? existing.rate : '' };
      }),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this toll plaza? This cannot be undone.')) return;
    await api.delete(`/plazas/${id}`);
    loadPlazas();
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Toll Plazas</h1>
        <p className="eyebrow">Configure plazas and per-vehicle rates</p>
      </div>

      <div className="panel">
        <h2>{editingId ? 'Edit plaza' : 'Add a new plaza'}</h2>
        {error && <div className="error-banner">{error}</div>}
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="e.g. NH-2 Durgapur Toll Plaza"
              required
            />
          </label>
          <label>
            Location
            <input
              value={form.location}
              onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
              placeholder="e.g. Durgapur, West Bengal"
              required
            />
          </label>

          <div className="rate-grid">
            {form.rates.map((r) => (
              <label key={r.vehicleType}>
                {r.vehicleType} rate (₹)
                <input
                  type="number"
                  min="0"
                  value={r.rate}
                  onChange={(e) => handleRateChange(r.vehicleType, e.target.value)}
                  required
                />
              </label>
            ))}
          </div>

          <div className="form-actions">
            <button type="submit">{editingId ? 'Update plaza' : 'Add plaza'}</button>
            {editingId && (
              <button type="button" className="secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="panel">
        <h2>All plazas</h2>
        {plazas.length === 0 ? (
          <p className="muted">No plazas yet. Add one above to start logging traffic.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Location</th>
                <th>Rates</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {plazas.map((plaza) => (
                <tr key={plaza._id}>
                  <td>{plaza.name}</td>
                  <td>{plaza.location}</td>
                  <td>
                    <div className="pill-row">
                      {plaza.rates.map((r) => (
                        <span className="rate-pill" key={r.vehicleType}>
                          {r.vehicleType} ₹{r.rate}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="actions-cell">
                    <button className="link" onClick={() => handleEdit(plaza)}>
                      Edit
                    </button>
                    <button className="link danger" onClick={() => handleDelete(plaza._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Plazas;
