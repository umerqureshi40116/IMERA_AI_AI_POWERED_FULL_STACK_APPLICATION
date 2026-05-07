import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPatients } from "../api";

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getPatients()
      .then(setPatients)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Patients</h1>
        <Link to="/add-patient">
          <button>+ Add Patient</button>
        </Link>
      </div>
      <input
        type="text"
        placeholder="Search by email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 10, padding: 5, width: "250px" }}
      />

      {patients.length === 0 ? (
        <p>No patients registered yet.</p>
      ) : (
        <table
          border="1"
          cellPadding="8"
          style={{ borderCollapse: "collapse", width: "100%" }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Reason for Visit</th>
              <th>Registered</th>
            </tr>
          </thead>
          <tbody>
            {patients
              .filter((p) =>
                p.email.toLowerCase().includes(search.toLowerCase()),
              )
              .map((p) => (
                <tr key={p.id}>
                  <td>
                    <Link to={`/patients/${p.id}`}>{p.full_name}</Link>
                  </td>
                  <td>{p.email}</td>
                  <td>{p.reason_for_visit}</td>
                  <td>{new Date(p.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
