import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // store your key in .env
});

// ---------- Routes ----------

// Simple test route
app.get("/", (req, res) => {
  res.send("✅ AI Backend is running");
});

// AI route: summarize and create learning path
app.post("/api/generate-learning-path", async (req, res) => {
  try {
    const { files, links, blogs } = req.body;

    // Combine user data into a single context
    const context = `
    The user uploaded files: ${files?.map(f => f.name).join(", ") || "none"}
    Links provided: ${links?.map(l => `${l.title} (${l.url})`).join("; ") || "none"}
    Blogs: ${blogs?.map(b => `${b.title}: ${b.description}`).join("; ") || "none"}
    `;

    // Call OpenAI
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // use GPT-4o-mini for efficiency
      messages: [
        { role: "system", content: "You are an AI tutor. Summarize user resources and generate a clear step-by-step learning path." },
        { role: "user", content: context }
      ],
    });

    const aiOutput = response.choices[0].message.content;

    res.json({ learningPath: aiOutput });
  } catch (error) {
    console.error("❌ Error generating path:", error);
    res.status(500).json({ error: "Failed to generate learning path" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
