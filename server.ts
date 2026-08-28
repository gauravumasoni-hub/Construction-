import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Lazy initializer for Gemini client
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY not configured. AI features will return fallback expert guidance.");
    }
    genAIClient = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAIClient;
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Construction AI endpoint: Q&A, Structural Diagnostics, Latest Tech Explanations, Cost Optimization Tips
app.post("/api/construction-ai/consult", async (req, res) => {
  try {
    const { query, category, language = "hi", contextData } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const ai = getGenAI();
    const systemPrompt = `You are NirmanGuru (निर्माण गुरु), a master civil engineer and modern construction expert with 25+ years of on-site and high-tech structural experience in India and globally.
You provide deep, accurate, practical, and standard-compliant (IS 456:2000, IS 875, IS 1893, IS 13920, National Building Code 2016, modern ACI/Eurocode) advice.

Target Language: ${language === "en" ? "English" : "Hindi (or conversational Hinglish with clear Devanagari/Hindi terms so builders, contractors, engineers, and home owners can easily understand)"}.
Category Context: ${category || "General Construction & Modern Tech"}.
${contextData ? `Additional Site / Project Parameters: ${JSON.stringify(contextData)}` : ""}

Key instructions:
1. Cover latest 2025/2026 construction developments where applicable (e.g. 3D Concrete Printing, AAC Blocks vs Fly-Ash, M-Sand vs River Sand, Ready-Mix Concrete RMC, Pre-cast modules, Carbon-cured concrete, Smart BIM, Self-healing bacterial concrete, Waterproofing crystalline & polyurea coatings).
2. Give actionable steps: Mix ratios (Cement:Sand:Aggregate:Water), curing period (minimum 7-14-21 days), steel rebar diameters and spacing, quality tests (Slump test, rebound hammer, silt content, water absorption), safety precautions.
3. If estimating or diagnosing cracks/defects, distinguish between structural (shear/flexure diagonal cracks) and non-structural (shrinkage/hairline cracks) and provide exact remediation chemicals (epoxy injection, micro-concrete, polymer mortar).
4. Maintain a respectful, encouraging, expert tone with clear formatting using bullet points, bold headings, and clear step-by-step numbers.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: query,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.4,
      },
    });

    const reply = response.text || "निर्माण जानकारी प्राप्त करने में असमर्थ। कृपया पुनः प्रयास करें।";
    res.json({ success: true, reply });
  } catch (error: any) {
    console.error("AI Construction Consultant error:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to generate construction advice",
      fallbackReply: "कंस्ट्रक्शन तकनीकी सहायता प्रणाली से संपर्क नहीं हो पाया। कृपया इंटरनेट कनेक्शन या सेटिंग जांचें।"
    });
  }
});

// AI Material & Cost Estimation Analysis
app.post("/api/construction-ai/estimate-advice", async (req, res) => {
  try {
    const { plotArea, builtUpArea, floors, qualityTier, location, language = "hi" } = req.body;
    const ai = getGenAI();

    const prompt = `Provide a comprehensive modern construction cost optimization and material breakdown advisory for:
- Plot Area: ${plotArea} sq.ft
- Total Built-Up Area: ${builtUpArea} sq.ft
- Number of Floors: G+${floors - 1} (${floors} levels)
- Construction Quality Grade: ${qualityTier} (Budget / Standard / Premium / Luxury)
- Location/Region: ${location || "India"}

Give practical recommendations on:
1. Exact thumb-rule material requirements (Cement bags, Steel weight in MT, Sand/M-Sand cft, 20mm/10mm Aggregate cft, Bricks/AAC blocks, Tiles, Paint, Plumbing/Electrical budget percentage).
2. Cost saving tips without compromising structural safety (IS Code compliance).
3. Modern alternative materials to save 10-18% cost and speed up construction by 30%.
4. Common contractor hidden charges and milestone payment schedule advice.

Answer in ${language === "en" ? "English" : "Hindi with clear terms"}. Format with clean markdown headings and tables/bullet points.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a Chief Quantity Surveyor & Construction Project Manager expert in Indian & global construction costing.",
        temperature: 0.3,
      },
    });

    res.json({ success: true, advice: response.text });
  } catch (error: any) {
    console.error("AI Estimation error:", error);
    res.status(500).json({ success: false, error: error?.message || "Estimation analysis failed" });
  }
});

// Vite Middleware integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🏗️ NirmanGyan Server running on http://localhost:${PORT}`);
  });
}

startServer();
