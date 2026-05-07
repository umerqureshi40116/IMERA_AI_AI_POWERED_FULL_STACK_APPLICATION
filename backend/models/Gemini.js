const { GoogleGenerativeAI } = require("@google/generative-ai");

// MUST exist at module level
const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function getAISummary(reasonForVisit, age) {
  try {
    const model = client.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
You are a STRICT medical triage assistant.

You MUST follow these rules:
- If "cancer", "critical", "last stage", "severe pain", "breathing issues" → ALWAYS High urgency
- If mild symptoms → Low
- Everything else → Medium

Patient Age: ${age}
Reason: ${reasonForVisit}

Return ONLY valid JSON:
{
  "urgency_level": "Low | Medium | High",
  "suggested_dept": "",
  "key_concerns": "",
  "recommended_action": ""
}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    if (!text) throw new Error("Empty AI response");

    // safer cleanup
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new Error("No JSON found in AI response");
    }

    const parsed = JSON.parse(cleaned.slice(start, end + 1));

    return parsed;
  } catch (err) {
    console.error("Gemini error:", err.message);

    // fallback so frontend NEVER crashes
    return {
      urgency_level: "Unknown",
      suggested_dept: "Review Required",
      key_concerns: "AI failed: " + err.message,
      recommended_action: "Manual doctor review",
    };
  }
}

module.exports = { getAISummary };
