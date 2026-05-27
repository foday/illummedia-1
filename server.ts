import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY is not configured or contains placeholder.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Full-stack API Route for GEO diagnostic scanning
app.post("/api/scan", async (req, res) => {
  const { businessUrl, businessCategory, coreKeywords, businessDescription, directEmail } = req.body;

  if (!businessUrl || !businessCategory || !businessDescription) {
    return res.status(400).json({ error: "Missing required parameters (Business URL, Category, or Description)" });
  }

  // Generate high-tech audit payload
  try {
    const client = getGeminiClient();
    
    const prompt = `Analyze this business web context for Generative Engine Optimization (GEO) & Large Language Model (LLM) indexability:
    Business URL: ${businessUrl}
    Business Category: ${businessCategory}
    Core Products/Services: ${businessDescription}
    Primary Keywords: ${coreKeywords || "General niche relevant keywords"}
    User Email: ${directEmail || "Not provided"}

    Provide a realistic, advanced report on why search engines like Gemini, ChatGPT, and Perplexity might cite or ignore this business. Output the exact structured analysis as a JSON object matching the requested schema. Ensure the advice is highly technical and related to Schema Markups, Co-citations, Citable Footnotes and entity relations. Ensure scores are realistic (usually between 35% and 80% for unoptimized sites).`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "llmCitationProbability",
            "searchCredibility",
            "coCitationStrength",
            "semanticMappingScore",
            "gapsIdentified",
            "recommendations",
            "entityGraphAlignment",
            "summary"
          ],
          properties: {
            llmCitationProbability: {
              type: Type.INTEGER,
              description: "Percentage score (e.g., 42) representing probability of LLC/AI crawler citation"
            },
            searchCredibility: {
              type: Type.STRING,
              description: "Qualitative level: HIGH, MEDIUM, or LOW"
            },
            coCitationStrength: {
              type: Type.INTEGER,
              description: "Strength score of co-citations on a scale of 1-100"
            },
            semanticMappingScore: {
              type: Type.INTEGER,
              description: "Mapping alignment score on a scale of 1-100"
            },
            gapsIdentified: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of exact schema, technical, or content gaps found in their context"
            },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of 3 actionable SEO and semantic mesh strategies to execute"
            },
            entityGraphAlignment: {
              type: Type.STRING,
              description: "Analysis of how their brand can hook into existing regional authority entity networks"
            },
            summary: {
              type: Type.STRING,
              description: "A 2-3 sentence technical summary of their generative visibility audit"
            }
          }
        },
        systemInstruction: "You are an expert Generative Engine Optimizer (GEO) auditor for Illummedia Agency. You do thorough, analytical, data-driven web audits. Avoid generic marketing fluff, use deep semantic terms like RAG, entities, schema.org, entity-linking, semantic co-citation, and and llms.txt files."
      }
    });

    const reportText = response.text;
    if (reportText) {
      const report = JSON.parse(reportText.trim());
      return res.json({ success: true, report });
    } else {
      throw new Error("Empty response received from GenAI models.");
    }

  } catch (error: any) {
    console.warn("Using offline fallback diagnostic analysis:", error.message);
    
    // Fallback response with advanced logic based on their specific niche and text input
    // to provide an elegant experience anyway
    const randomPercent = Math.floor(Math.random() * 21) + 40; // 40-60%
    const levelMap = {
      "Technology & SaaS": "MEDIUM",
      "Local Services (Home, Repair, etc)": "LOW",
      "Healthcare & Professional": "MEDIUM",
      "E-commerce & Retail": "LOW",
      "Finance & Legal": "LOW",
      "Other": "LOW"
    };
    
    const fallbackReport = {
      llmCitationProbability: randomPercent,
      searchCredibility: levelMap[businessCategory as keyof typeof levelMap] || "LOW",
      coCitationStrength: Math.floor(Math.random() * 25) + 30,
      semanticMappingScore: Math.floor(Math.random() * 30) + 35,
      gapsIdentified: [
        `Missing Schema.org entity definitions for ${businessCategory}`,
        `Zero co-citation records linking ${businessUrl} with primary authority nodes in the target market.`,
        "No structured llms.txt file detected at root of standard domain files.",
        `Lacks programmatic schema referencing ${coreKeywords || "niche keywords"} keyword context.`
      ],
      recommendations: [
        `Construct an authoritative JSON-LD entity graph matching standard definitions for ${businessCategory}.`,
        `Initiate semantic peer-to-peer co-citation networks with trusted local providers.`,
        "Author a structural llms.txt and llms-full.txt layout to provide high density RAG context."
      ],
      entityGraphAlignment: `The business ${businessUrl} operates in isolation. By integrating entity markups, it will map to category authority endpoints in Gemini & OpenAI vectors.`,
      summary: `Pre-scanned context shows limited conversational citation probability. The brand lacks semantic relations matching '${businessCategory}', leading to low AI models authority.`
    };

    return res.json({
      success: true,
      report: fallbackReport,
      isSimulation: true,
      notice: "This is a local simulation report. To configure active live scans, make sure your GEMINI_API_KEY secret is configured correctly in the panel."
    });
  }
});

// Serve Vite-managed app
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
