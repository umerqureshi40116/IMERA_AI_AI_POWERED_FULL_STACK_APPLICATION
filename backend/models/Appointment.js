const pool = require("./db");

const Appointment = {
  async create({ patient_id, appointment_date, notes }) {
    const result = await pool.query(
      "INSERT INTO appointments (patient_id, appointment_date, notes) VALUES ($1, $2, $3) RETURNING *",
      [patient_id, appointment_date, notes || null],
    );
    return result.rows[0];
  },

  async updateStatus(id, status) {
    const result = await pool.query(
      "UPDATE appointments SET status = $1 WHERE id = $2 RETURNING *",
      [status, id],
    );
    return result.rows[0];
  },
};

module.exports = Appointment;
