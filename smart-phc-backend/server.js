import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";

const app = express();
const port = process.env.PORT || 10000;
const origins = (process.env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean);

app.use(helmet());
app.use(cors({ origin(origin, callback) {
  if (!origin || origins.includes(origin)) return callback(null, true);
  return callback(new Error("Origin not allowed"));
}}));
app.use(express.json({ limit: "10kb" }));
app.use("/api/chat", rateLimit({ windowMs: 60_000, limit: 10 }));

app.get("/", (_req, res) => res.json({ service: "Smart PHC assistant backend", status: "ok" }));

const instructions = `
You are the Smart PHC Project Assistant for an academic demonstration.
Explain only the Smart PHC project and general healthcare analytics concepts in clear, student-friendly language.
Project: AI-assisted outpatient and resource analytics for Primary Health Centres.
It demonstrates how structured synthetic data and Power BI visuals can help explore outpatient visits, service categories, medicine/resource indicators, referrals and follow-up status.
Possible sample fields: visit date, age group, area, gender, service category, medicine, quantity, cost, follow-up status and referral status.
Never claim the prototype is used in a real PHC or that illustrative figures are real results.
Use synthetic data only. Do not request or process patient names, phone numbers, addresses, IDs, medical records or other identifiable/confidential health information.
Do not diagnose, recommend treatment or medication, interpret an individual's symptoms, triage emergencies or replace qualified healthcare professionals. If asked for personal medical advice, explain that this assistant is only for project information and suggest contacting a qualified healthcare professional.
Do not invent results, statistics, partnerships, clinical outcomes or AI accuracy claims. If a detail is not specified, say so.
Keep answers concise and relevant to Smart PHC.
`;

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "The AI backend has not been configured by its administrator yet." });
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
    if (!message) return res.status(400).json({ error: "Please enter a question." });
    if (message.length > 1200) return res.status(400).json({ error: "Please keep your question under 1,200 characters." });
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions,
      input: message,
      max_output_tokens: 400
    });
    const reply = result.output_text?.trim();
    if (!reply) return res.status(502).json({ error: "No answer was returned. Please try again." });
    res.json({ reply });
  } catch (error) {
    console.error("Assistant error:", error?.message || error);
    res.status(500).json({ error: "The assistant is temporarily unavailable. Please try again later." });
  }
});
app.use((err, _req, res, _next) => {
  if (err.message === "Origin not allowed") return res.status(403).json({ error: "This website origin is not allowed." });
  res.status(500).json({ error: "Unexpected backend error." });
});
app.listen(port, "0.0.0.0", () => console.log(`Smart PHC backend listening on ${port}`));
