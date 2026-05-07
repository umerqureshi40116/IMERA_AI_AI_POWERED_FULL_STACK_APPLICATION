const BASE = "http://localhost:5000/api";

export async function getPatients() {
  const res = await fetch(`${BASE}/patients`);
  if (!res.ok) throw new Error("Failed to fetch patients");
  return res.json();
}

export async function getPatient(id) {
  const res = await fetch(`${BASE}/patients/${id}`);
  if (!res.ok) throw new Error("Failed to fetch patient");
  return res.json();
}

export async function createPatient(data) {
  const res = await fetch(`${BASE}/patients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Failed to create patient");
  return json;
}

export async function deletePatient(id) {
  const res = await fetch(`${BASE}/patients/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete patient");
}

export async function createAppointment(data) {
  const res = await fetch(`${BASE}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Failed to create appointment");
  return json;
}

export async function updateAppointmentStatus(id, status) {
  const res = await fetch(`${BASE}/appointments/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Failed to update appointment");
  return json;
}

export async function getAISummary(id) {
  const res = await fetch(`/api/patients/${id}/ai-summary`, {
    method: "POST",
  });

  if (!res.ok) {
    throw new Error("API failed: " + res.status);
  }

  return res.json();
}
