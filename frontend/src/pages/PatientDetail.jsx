import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPatient, deletePatient, updateAppointmentStatus, getAISummary } from "../api";
import AppointmentForm from "../components/AppointmentForm";

export default function PatientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [error, setError] = useState("");
  // PART 2 AI INTERGATION
  const [aiSummary, setAiSummary] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  function load() {
    getPatient(id)
      .then(setPatient)
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    load();
  }, [id]);

  async function handleDelete() {
    if (!window.confirm("Delete this patient and all their appointments?"))
      return;
    try {
      await deletePatient(id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(appointmentId, status) {
    try {
      await updateAppointmentStatus(appointmentId, status);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleGetAISummary() {
    setAiLoading(true);
    setError("");
    try {
      const summary = await getAISummary(id);
      setAiSummary(summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setAiLoading(false);
    }
  }
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!patient) return <p>Loading...</p>;

  return (
    <div>
      <button onClick={() => navigate("/")}>← Back</button>

      <h1>{patient.full_name}</h1>
      <p>
        <strong>Age:</strong> {patient.age}
      </p>
      <p>
        <strong>Email:</strong> {patient.email}
      </p>
      <p>
        <strong>Phone:</strong> {patient.phone || "—"}
      </p>
      <p>
        <strong>Reason for Visit:</strong> {patient.reason_for_visit}
      </p>
      <p>
        <strong>Registered:</strong>{" "}
        {new Date(patient.created_at).toLocaleString()}
      </p>

      <button onClick={handleDelete} style={{ color: "red" }}>
        Delete Patient
      </button>

      <hr />
      {/* AI INTAKE SUMMARY */}
      <h2>AI Intake Summary</h2>
      <button onClick={handleGetAISummary} disabled={aiLoading}>
        {aiLoading ? "Loading..." : "Generate AI Summary"}
      </button>

      {aiSummary && (
        <div
          style={{
            marginTop: 20,
            padding: 15,
            border: "1px solid #ddd",
            borderRadius: 4,
          }}
        >
          <h3>Summary Results</h3>
          <p>
            <strong>Urgency Level:</strong> {aiSummary.urgency_level}
          </p>
          <p>
            <strong>Suggested Department:</strong> {aiSummary.suggested_dept}
          </p>
          <p>
            <strong>Key Concerns:</strong> {aiSummary.key_concerns}
          </p>
          <p>
            <strong>Recommended Action:</strong> {aiSummary.recommended_action}
          </p>
        </div>
      )}

      <hr />

      <h2>Appointments</h2>

      {patient.appointments.length === 0 ? (
        <p>No appointments yet.</p>
      ) : (
        <table
          border="1"
          cellPadding="8"
          style={{ borderCollapse: "collapse", width: "100%" }}
        >
          <thead>
            <tr>
              <th>Date</th>
              <th>Status</th>
              <th>Notes</th>
              <th>Update Status</th>
            </tr>
          </thead>
          <tbody>
            {patient.appointments.map((a) => (
              <tr key={a.id}>
                <td>{new Date(a.appointment_date).toLocaleString()}</td>
                <td>{a.status}</td>
                <td>{a.notes || "—"}</td>
                <td>
                  <select
                    value={a.status}
                    onChange={(e) => handleStatusChange(a.id, e.target.value)}
                  >
                    <option value="pending">pending</option>
                    <option value="confirmed">confirmed</option>
                    <option value="cancelled">cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <hr />
      <h2>Schedule New Appointment</h2>
      <AppointmentForm patientId={patient.id} onSuccess={load} />
    </div>
  );
}
