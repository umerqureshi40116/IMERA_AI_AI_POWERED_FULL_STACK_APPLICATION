const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

const VALID_STATUSES = ["pending", "confirmed", "cancelled"];

// POST /api/appointments
router.post("/", async (req, res) => {
  const { patient_id, appointment_date, notes } = req.body;

  if (!patient_id || !appointment_date) {
    return res
      .status(400)
      .json({ error: "patient_id and appointment_date are required" });
  }

  try {
    const appointment = await Appointment.create({
      patient_id,
      appointment_date,
      notes,
    });
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/appointments/:id
router.put("/:id", async (req, res) => {
  const { status } = req.body;

  if (!status || !VALID_STATUSES.includes(status)) {
    return res
      .status(400)
      .json({ error: "status must be pending, confirmed, or cancelled" });
  }

  try {
    const appointment = await Appointment.updateStatus(req.params.id, status);
    if (!appointment)
      return res.status(404).json({ error: "Appointment not found" });
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
