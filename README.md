# 🧠 Client Intelligence Dashboard

An AI-powered dashboard that analyzes health coaching conversations and transforms them into structured, actionable client intelligence using Google Gemini AI.

## 📌 Overview

Client Intelligence Dashboard helps health and wellness coaches quickly understand client progress by analyzing conversation transcripts. Instead of manually reviewing long chat histories, the application extracts meaningful insights, identifies risks, and generates coaching recommendations with supporting evidence.

---

## ✨ Features

- 📄 Upload or paste conversation transcripts
- 🤖 AI-powered conversation analysis using Google Gemini
- 📊 Weekly client summary
- 🥗 Nutrition adherence analysis
- 🏃 Exercise & step tracking
- 😴 Sleep quality analysis
- 💧 Water intake monitoring
- 🧠 Symptoms & stress detection
- 📈 Client engagement analysis
- 🚩 Risk & attention flags
- ✅ Pending action items
- 👨‍⚕️ Coach recommendations
- 📑 Supporting evidence for every important finding
- 🎯 Confidence scores for extracted insights
- 🏷️ Information classification:
  - Confirmed Facts
  - Client Reported
  - AI Inference
  - Missing Information
- 👥 Human Review Panel (Approve / Reject)
- 🔍 Search & filter functionality
- 📤 Export reports (PDF, CSV, JSON)

---

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React

### Backend
- Node.js
- Express.js

### AI
- Google Gemini API

### Build Tool
- Vite

---

## 📂 Project Structure

```
client-intelligence-dashboard/
│── src/
│── public/
│── server.ts
│── package.json
│── vite.config.ts
│── tsconfig.json
│── .env
│── README.md
```

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/client-intelligence-dashboard.git

cd client-intelligence-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

---

### 4. Start the development server

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:3000
```

---

## 📊 Dashboard Modules

- Weekly Client Summary
- Nutrition Adherence
- Exercise / Steps
- Sleep Analysis
- Water Intake
- Symptoms & Stress
- Engagement Level
- Key Barriers
- Pending Actions
- Risk & Attention Flags
- Coach Recommendations
- Supporting Evidence
- Human Review Panel

---

## 🧠 AI Workflow

1. User pastes or uploads a conversation.
2. The transcript is sent to the Express backend.
3. Google Gemini analyzes the conversation.
4. Structured client intelligence is generated.
5. Results are displayed in an interactive dashboard.
6. Coaches can review, approve, or reject AI-generated insights.

---

## 📌 Information Classification

Every extracted insight is categorized as one of the following:

| Classification | Description |
|---------------|-------------|
| ✅ Confirmed Fact | Verified information confirmed by the coach or objective data. |
| 🟦 Client Reported | Information directly stated by the client. |
| 🟧 AI Inference | Logical conclusions inferred by the AI. |
| ⚪ Missing Information | Information not available in the conversation. |

---

## 🎯 Future Improvements

- Multi-client dashboard
- Authentication & role-based access
- Historical trend analysis
- Integration with Google Fit / Apple Health / Fitbit
- Conversation highlighting for evidence
- Feedback loop to improve AI accuracy
- Advanced analytics & reporting

---

## 👨‍💻 Author

**Dwarika Nath Pandey**
