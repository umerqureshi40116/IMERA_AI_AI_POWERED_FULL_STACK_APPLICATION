const pool = require("./db");

const Patient = {
  async getAll() {
    const result = await pool.query(
      "SELECT id, full_name, email, reason_for_visit, created_at FROM patients ORDER BY created_at DESC",
    );
    return result.rows;
  },

  async getById(id) {
    const patient = await pool.query("SELECT * FROM patients WHERE id = $1", [
      id,
    ]);
    const appointments = await pool.query(
      "SELECT * FROM appointments WHERE patient_id = $1 ORDER BY appointment_date ASC",
      [id],
    );
    return { ...patient.rows[0], appointments: appointments.rows };
  },

  async create({ full_name, age, email, phone, reason_for_visit }) {
    const result = await pool.query(
      "INSERT INTO patients (full_name, age, email, phone, reason_for_visit) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [full_name, age, email, phone || null, reason_for_visit],
    );
    return result.rows[0];
  },

  async delete(id) {
    await pool.query("DELETE FROM patients WHERE id = $1", [id]);
  },
};

module.exports = Patient;
