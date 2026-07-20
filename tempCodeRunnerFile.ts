import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initializer for Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
      throw new Error('GEMINI_API_KEY environment variable is not set. Please set it in Settings > Secrets.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// -------------------------------------------------------------
// AI Analysis endpoint
// -------------------------------------------------------------
app.post('/api/analyze', async (req, res) => {
  const { conversationText } = req.body;

  if (!conversationText || conversationText.trim() === '') {
    return res.status(400).json({ error: 'Conversation text is required.' });
  }

  try {
    const ai = getGeminiClient();

    // Define the structured JSON schema for client intelligence extraction
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        weeklySummary: {
          type: Type.OBJECT,
          description: "One paragraph summarizing the client's overall weekly progress, including key achievements, setbacks, and overall trend.",
          properties: {
            text: { type: Type.STRING },
            achievements: { type: Type.ARRAY, items: { type: Type.STRING } },
            setbacks: { type: Type.ARRAY, items: { type: Type.STRING } },
            trend: { type: Type.STRING, description: "Improving, Steady, or Declining with brief explanation" }
          },
          required: ["text", "achievements", "setbacks", "trend"]
        },
        nutrition: {
          type: Type.OBJECT,
          description: "Analysis of nutrition habits, meal consistency, and dietary choices.",
          properties: {
            status: { type: Type.STRING, description: "Excellent, Good, Moderate, or Poor" },
            confidence: { type: Type.INTEGER, description: "Confidence score out of 100" },
            evidence: { type: Type.STRING, description: "Exact quote from the conversation as supporting quote" },
            details: { type: Type.STRING, description: "Detailed summary of client reported nutrition" },
            classification: { type: Type.STRING, description: "Must be one of: 'Confirmed Fact', 'Client Reported', 'AI Inference', or 'Missing Information'" }
          },
          required: ["status", "confidence", "evidence", "details", "classification"]
        },
        exercise: {
          type: Type.OBJECT,
          description: "Analysis of physical activities, steps, workouts, and consistency.",
          properties: {
            status: { type: Type.STRING, description: "Excellent, Good, Moderate, or Poor" },
            confidence: { type: Type.INTEGER, description: "Confidence score out of 100" },
            evidence: { type: Type.STRING, description: "Exact quote from conversation" },
            details: { type: Type.STRING, description: "Detailed description of physical activities" },
            classification: { type: Type.STRING, description: "Must be one of: 'Confirmed Fact', 'Client Reported', 'AI Inference', or 'Missing Information'" },
            frequency: { type: Type.STRING, description: "Exercise frequency e.g. '2 workouts per week'" },
            avgSteps: { type: Type.INTEGER, description: "Estimated average steps per day. 0 if not discussed." },
            consistency: { type: Type.STRING, description: "Workout consistency assessment" }
          },
          required: ["status", "confidence", "evidence", "details", "classification", "frequency", "avgSteps", "consistency"]
        },
        sleep: {
          type: Type.OBJECT,
          description: "Analysis of client sleep patterns, duration, and quality.",
          properties: {
            status: { type: Type.STRING, description: "Excellent, Good, Moderate, or Poor" },
            confidence: { type: Type.INTEGER, description: "Confidence score out of 100" },
            evidence: { type: Type.STRING, description: "Exact quote from conversation" },
            details: { type: Type.STRING, description: "Description of sleep quality and details" },
            classification: { type: Type.STRING, description: "Must be one of: 'Confirmed Fact', 'Client Reported', 'AI Inference', or 'Missing Information'" },
            duration: { type: Type.NUMBER, description: "Average sleep duration in hours. 0 if not discussed." },
            quality: { type: Type.STRING, description: "Quality rating e.g., 'Restless', 'Deep', 'Short'" },
            issues: { type: Type.STRING, description: "Any sleep issues detected (e.g., 'Insomnia', 'Waking up early', 'None')" }
          },
          required: ["status", "confidence", "evidence", "details", "classification", "duration", "quality", "issues"]
        },
        water: {
          type: Type.OBJECT,
          description: "Analysis of hydration and water intake habits.",
          properties: {
            status: { type: Type.STRING, description: "Excellent, Good, Moderate, or Poor" },
            confidence: { type: Type.INTEGER, description: "Confidence score out of 100" },
            evidence: { type: Type.STRING, description: "Exact quote from conversation" },
            details: { type: Type.STRING },
            classification: { type: Type.STRING, description: "Must be one of: 'Confirmed Fact', 'Client Reported', 'AI Inference', or 'Missing Information'" },
            averageIntake: { type: Type.STRING, description: "Average intake (e.g. '1.5 Liters')" },
            goalCompletion: { type: Type.STRING, description: "Hydration goal completion summary" }
          },
          required: ["status", "confidence", "evidence", "details", "classification", "averageIntake", "goalCompletion"]
        },
        symptomsStress: {
          type: Type.OBJECT,
          description: "Analysis of symptoms, stress levels, mood, and mental health.",
          properties: {
            status: { type: Type.STRING, description: "Normal, Elevated, Severe, or Not discussed" },
            confidence: { type: Type.INTEGER, description: "Confidence score out of 100" },
            evidence: { type: Type.STRING, description: "Exact quote" },
            details: { type: Type.STRING },
            classification: { type: Type.STRING, description: "Must be one of: 'Confirmed Fact', 'Client Reported', 'AI Inference', or 'Missing Information'" },
            symptoms: { type: Type.STRING, description: "Detected symptoms (e.g., 'Headaches', 'Fatigue', 'None')" },
            stressLevel: { type: Type.INTEGER, description: "Stress scale from 1 to 10. 0 if not mentioned." },
            mood: { type: Type.STRING, description: "Detected emotional state or mood" },
            mentalWellbeing: { type: Type.STRING }
          },
          required: ["status", "confidence", "evidence", "details", "classification", "symptoms", "stressLevel", "mood", "mentalWellbeing"]
        },
        engagement: {
          type: Type.OBJECT,
          description: "Estimate of the client's compliance and response engagement.",
          properties: {
            level: { type: Type.STRING, description: "High, Medium, or Low" },
            confidence: { type: Type.INTEGER },
            reasoning: { type: Type.STRING, description: "Explanation for estimated level based on conversation frequency, tone, motivation, and consistency" },
            frequency: { type: Type.STRING, description: "Brief description of client check-in frequency" },
            motivation: { type: Type.STRING, description: "Motivation level evaluation" },
            consistency: { type: Type.STRING, description: "Check-in consistency" },
            tone: { type: Type.STRING, description: "Client's conversational tone" }
          },
          required: ["level", "confidence", "reasoning", "frequency", "motivation", "consistency", "tone"]
        },
        barriers: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING, description: "Bullet description of a key barrier, e.g., 'Busy work schedule'" },
              category: { type: Type.STRING, description: "Category, e.g., Work, Sleep, Stress, Motivation" }
            },
            required: ["id", "text", "category"]
          }
        },
        pendingActions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING, description: "Actionable item, e.g., 'Increase daily protein to 120g'" },
              completed: { type: Type.BOOLEAN, description: "Default false" }
            },
            required: ["id", "text", "completed"]
          }
        },
        risks: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING, description: "Risk flag title, e.g., 'Severe Stress & Sleep Deprivation'" },
              severity: { type: Type.STRING, description: "Low, Medium, High, or Critical" },
              evidence: { type: Type.STRING, description: "Exact quote from client supporting the risk" },
              category: { type: Type.STRING, description: "Category, e.g., Sleep, Stress, Nutrition, Exercise, Medication" }
            },
            required: ["id", "title", "severity", "evidence", "category"]
          }
        },
        recommendations: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              recommendation: { type: Type.STRING, description: "Actionable task for coach, e.g., 'Schedule a 15-min stress de-escalation call'" },
              reasoning: { type: Type.STRING, description: "Reasoning backed by evidence, e.g., 'Client reported sleeping 5 hours due to work stress'" }
            },
            required: ["id", "recommendation", "reasoning"]
          }
        },
        chartData: {
          type: Type.OBJECT,
          description: "Reconstructed 7-day trend values based on the conversation text or intelligent inference for visualization.",
          properties: {
            nutritionTrend: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  adherence: { type: Type.INTEGER, description: "Percentage value e.g., 85" }
                },
                required: ["day", "adherence"]
              }
            },
            exerciseTrend: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  steps: { type: Type.INTEGER, description: "Daily step count" },
                  workouts: { type: Type.INTEGER, description: "0 or 1" }
                },
                required: ["day", "steps", "workouts"]
              }
            },
            sleepTrend: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  hours: { type: Type.NUMBER, description: "Sleep hours" },
                  quality: { type: Type.INTEGER, description: "Sleep quality score 1-10" }
                },
                required: ["day", "hours", "quality"]
              }
            },
            waterTrend: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  liters: { type: Type.NUMBER, description: "Water in liters" }
                },
                required: ["day", "liters"]
              }
            },
            stressTrend: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  stressLevel: { type: Type.INTEGER, description: "Stress score 1-10" }
                },
                required: ["day", "stressLevel"]
              }
            },
            engagementTrend: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  score: { type: Type.INTEGER, description: "Engagement index 1-100" }
                },
                required: ["day", "score"]
              }
            }
          },
          required: ["nutritionTrend", "exerciseTrend", "sleepTrend", "waterTrend", "stressTrend", "engagementTrend"]
        }
      },
      required: [
        "weeklySummary", "nutrition", "exercise", "sleep", "water", 
        "symptomsStress", "engagement", "barriers", "pendingActions", 
        "risks", "recommendations", "chartData"
      ]
    };

    const systemInstruction = `You are an elite Clinical Health Coaching Analyst.
Your core objective is to analyze conversation transcripts between a health coach and their client, extracting objective metrics, structured progress, and actionable client intelligence.

CRITICAL RULES:
1. NEVER FABRICATE information. If a detail is not mentioned or cannot be inferred, explicitly set the classification of that card/metric as 'Missing Information' and state that in the details.
2. CATEGORIZE every insight into one of the following exact 'classification' options:
   - 'Confirmed Fact': Verified by coach, objective metrics (e.g. weight reduced by 2 kg confirmed by scale or coach).
   - 'Client Reported': Client's subjective statements (e.g. 'Client says they drank 2 liters of water daily').
   - 'AI Inference': Logical conclusion derived from tone, omissions, or patterns (e.g. 'Client seems less motivated because they skipped twice'). NEVER present AI inference as fact.
   - 'Missing Information': Detail was not discussed or mentioned at all in the transcript.
3. EXTRACT SUPPORTING EVIDENCE: For every extracted card or risk flag, provide the exact quote from the conversation in the 'evidence' property. If there is no discussion, return empty or "Not discussed."
4. CONFIDENCE SCORES: Estimate a realistic confidence score (0-100) for each section based on the depth of detail and clarity in the conversation:
   - High detail & direct answers = 90-100%
   - Client-reported but vague = 60-80%
   - AI inferences = 40-70%
   - Missing or zero-discussion information = 0%
5. EXERCISE / STEPS: Estimate workout count, daily average steps, and evaluate consistency.
6. SLEEP: Extract sleep duration and quality.
7. BARRIERS & ACTIONS: Identify specific obstacles (barriers) and next action items (checklists) to assist the coach.
8. RISK FLAGS: Identify potential risk factors (e.g. stress, skipped meals, sleep deprivation) with realistic severities ('Low', 'Medium', 'High', 'Critical').
9. COACH RECOMMENDATIONS: Provide practical, concrete next steps for the coach with evidence-backed reasoning.
10. CHART DATA: Synthesize a realistic 7-day trend (Monday to Sunday) based on details mentioned in the transcript. For days not mentioned, logically extrapolate based on client reports (e.g., if client says they slept 5 hours for three nights and 7 hours otherwise, reflect this in the 7-day data).`;

    const modelName = 'gemini-3.5-flash';

    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        { text: `Conversation transcript to analyze:\n\n${conversationText}` }
      ],
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema,
        temperature: 0.1, // low temperature for precise extraction
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error('Gemini model did not return any text.');
    }

    const intelligenceData = JSON.parse(resultText);

    // Calculate dynamic stats
    const charCount = conversationText.length;
    const msgCount = (conversationText.match(/(Coach:|Client:|\[Coach\]|\[Client\]|\w+:)/g) || []).length || 10;
    
    // Count active items
    let insightsCount = 6; // nutrition, exercise, sleep, water, stress, engagement
    const risksCount = intelligenceData.risks?.length || 0;
    const recsCount = intelligenceData.recommendations?.length || 0;
    
    // Calculate average confidence
    const confidences = [
      intelligenceData.nutrition?.confidence ?? 0,
      intelligenceData.exercise?.confidence ?? 0,
      intelligenceData.sleep?.confidence ?? 0,
      intelligenceData.water?.confidence ?? 0,
      intelligenceData.symptomsStress?.confidence ?? 0,
      intelligenceData.engagement?.confidence ?? 0,
    ];
    const avgConfidence = Math.round(confidences.reduce((a, b) => a + b, 0) / confidences.length);

    // Inject calculated stats
    intelligenceData.stats = {
      charCount,
      msgCount,
      insightsCount,
      risksCount,
      recsCount,
      avgConfidence
    };

    return res.json(intelligenceData);

  } catch (error: any) {
    console.error('Error analyzing conversation:', error);
    return res.status(500).json({ error: error.message || 'Failed to analyze conversation.' });
  }
});

// -------------------------------------------------------------
// Vite or Production Static Handler
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
