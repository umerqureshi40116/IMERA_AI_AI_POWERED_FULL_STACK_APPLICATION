import { useState } from 'react';
import { createAppointment } from '../api';

export default function AppointmentForm({ patientId, onSuccess }) {
  const [form, setForm] = useState({ appointment_date: '', notes: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.appointment_date) {
      return setError('Appointment date is required.');
    }

    setLoading(true);
    try {
      await createAppointment({ patient_id: patientId, ...form });
      setForm({ appointment_date: '', notes: '' });
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div>
        <label>Date & Time *</label><br />
        <input
          name="appointment_date"
          type="datetime-local"
          value={form.appointment_date}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Notes</label><br />
        <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} />
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : 'Schedule Appointment'}
      </button>
    </form>
  );
}
