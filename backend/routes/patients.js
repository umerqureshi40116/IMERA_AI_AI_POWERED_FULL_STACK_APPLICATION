const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");
// AI Route Model
const { getAISummary } = require("../models/Gemini");


// GET /api/patients
router.get("/", async (req, res) => {
  try {
    const patients = await Patient.getAll();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/patients/:id
router.get("/:id", async (req, res) => {
  try {
    const patient = await Patient.getById(req.params.id);
    if (!patient.id)
      return res.status(404).json({ error: "Patient not found" });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/:id/ai-summary", async (req, res) => {
  try {
    const patient = await Patient.getById(req.params.id);
    if (!patient.id)
      return res.status(404).json({ error: "Patient not found" });

    const summary = await getAISummary(patient.reason_for_visit, patient.age);
    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/patients
router.post("/", async (req, res) => {
  const { full_name, age, email, phone, reason_for_visit } = req.body;

  if (!full_name || !age || !email || !reason_for_visit) {
    return res
      .status(400)
      .json({
        error: "full_name, age, email, and reason_for_visit are required",
      });
  }

  try {
    const patient = await Patient.create({
      full_name,
      age,
      email,
      phone,
      reason_for_visit,
    });
    res.status(201).json(patient);
  } catch (err) {
    if (err.code === "23505") {
      return res.status(400).json({ error: "Email already exists" });
    }
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/patients/:id
router.delete("/:id", async (req, res) => {
  try {
    await Patient.delete(req.params.id);
    res.json({ message: "Patient deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
