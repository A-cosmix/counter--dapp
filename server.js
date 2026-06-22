import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// 💰 SIMPLE FAKE PLAN SYSTEM (later Firebase upgrade)
function isPro(userPlan) {
  return userPlan === "pro";
}

app.post("/ai", async (req, res) => {
  const { message, plan } = req.body;

  // 💰 FREE LIMIT
  if (!isPro(plan)) {
    return res.json({
      reply: "🚀 Upgrade to PRO to unlock AI Coach, deep focus analysis & productivity system."
    });
  }

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are FocusShield AI — a premium productivity coach.

Rules:
- Give SHORT but SMART answers
- Be specific, not generic
- No repeated phrases like "stay consistent"
- Give ACTION steps
- Be slightly strict like a mentor
`
        },
        {
          role: "user",
          content: message
        }
      ]
    });

    res.json({
      reply: response.choices[0].message.content
    });

  } catch (err) {
    res.json({ reply: "AI error occurred" });
  }
});

app.listen(3000, () => {
  console.log("🔥 FocusShield AI SaaS running");
});