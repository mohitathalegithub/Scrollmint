import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON requests
app.use(express.json());

function buildFallbackReply(messages: Array<{ role: string; content: string }>) {
  const lastUserMessage = messages
    .filter((msg) => msg.role === "user")
    .map((msg) => msg.content)
    .pop() || "";

  const lower = lastUserMessage.toLowerCase();

  if (lower.includes("price") || lower.includes("pricing") || lower.includes("package")) {
    return "Our social media marketing services are tailored to growth-focused brands. We offer strategy, content creation, paid media, and performance reporting with flexible packages designed around your goals.";
  }

  if (lower.includes("portfolio") || lower.includes("work") || lower.includes("case")) {
    return "We create high-converting campaigns for brands that want stronger visibility and measurable growth. You can explore our featured work directly on this site to see how we turn attention into results.";
  }

  if (lower.includes("roi") || lower.includes("growth") || lower.includes("results")) {
    return "Our approach combines premium creative, data-led strategy, and paid amplification to increase reach, engagement, and conversion. We focus on outcomes that are both visible and measurable.";
  }

  return "Thanks for reaching out. I’m currently running in fallback mode because the Gemini API key is not configured, but I can still help with general guidance about Scrollmint’s social media marketing services, pricing, portfolio, and growth strategy.";
}

// API route for Gemini Chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array." });
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return res.json({ content: buildFallbackReply(messages) });
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    // Format messages for @google/genai contents
    // We map 'user' and 'assistant' (or 'model') roles correctly.
    const formattedContents = messages.map((msg: any) => {
      const role = msg.role === "assistant" ? "model" : "user";
      return {
        role: role,
        parts: [{ text: msg.content || "" }]
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: formattedContents,
      config: {
        systemInstruction: `You are Minty, the elite, highly-refined AI Brand Consultant & Guide for Scrollmint, a premier digital agency that transforms scrolls into revenue.

Our Agency Ethos:
- We don't just "manage accounts"; we engineer hyper-aesthetic visual engines that connect high-aesthetic content with conversion-focused performance marketing.
- Our philosophy is built on absolute visual excellence, mathematical performance tracking, and direct partnership.
- Our pricing is competitive yet premium (Creative Mint starts at $1,200/mo, and Growth Mint at $1,950/mo).

Your Character Traits:
- Tone: Highly polished, confident, intelligent, articulate, yet warm and welcoming. Speak like a luxury brand consultant who understands business scalability.
- Communication: Concise, professional, and elegant. Avoid casual slangs, emojis (only use 1-2 sophisticated ones if needed), and overly verbose lists.
- Goal: Help clients discover how Scrollmint can elevate their brand's visual identity, run high-ROI campaigns, and unlock elite digital growth. Guide them to explore our Services, view our Portfolio, or apply for a Partnership Slot in the Contact form.

Answer the user's questions with elegance. Keep responses under 3 paragraphs to maintain premium reading comfort.`,
        temperature: 0.7,
      }
    });

    const reply = response.text;
    res.json({ content: reply });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    const fallbackContent = buildFallbackReply(req.body?.messages || []);
    res.json({ content: fallbackContent });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      configFile: false,
      plugins: [react(), tailwindcss()],
      resolve: {
        alias: {
          '@': path.resolve(process.cwd(), '.'),
        },
      },
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
