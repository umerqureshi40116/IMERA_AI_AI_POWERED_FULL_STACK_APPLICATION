import { useState } from 'react';
import { createPatient } from '../api';

export default function PatientForm({ onSuccess }) {
  const [form, setForm] = useState({
    full_name: '', age: '', email: '', phone: '', reason_for_visit: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.full_name || !form.age || !form.email || !form.reason_for_visit) {
      return setError('Please fill in all required fields.');
    }

    setLoading(true);
    try {
      await createPatient(form);
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 480 }}>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div>
        <label>Full Name *</label><br />
        <input name="full_name" value={form.full_name} onChange={handleChange} />
      </div>
      <div>
        <label>Age *</label><br />
        <input name="age" type="number" value={form.age} onChange={handleChange} />
      </div>
      <div>
        <label>Email *</label><br />
        <input name="email" type="email" value={form.email} onChange={handleChange} />
      </div>
      <div>
        <label>Phone</label><br />
        <input name="phone" value={form.phone} onChange={handleChange} />
      </div>
      <div>
        <label>Reason for Visit *</label><br />
        <textarea name="reason_for_visit" value={form.reason_for_visit} onChange={handleChange} rows={3} />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : 'Register Patient'}
      </button>
    </form>
  );
}
