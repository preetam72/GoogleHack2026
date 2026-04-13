# ScamShield AI 🛡️

> **AI-powered real-time scam detection** — protecting digital citizens from phishing, OTP fraud, fake links, and more.

[![Built with Gemini](https://img.shields.io/badge/Powered%20by-Google%20Gemini%20AI-blue?logo=google)](https://aistudio.google.com/)
[![React](https://img.shields.io/badge/Frontend-React%2019-61DAFB?logo=react)](https://react.dev/)
[![Express](https://img.shields.io/badge/Backend-Express%205-black?logo=express)](https://expressjs.com/)
[![Built for](https://img.shields.io/badge/Built%20for-Google%20Hackathon%202026-orange)](https://github.com/preetam72/GoogleHack2026)

---

## 🚨 The Problem

Every day, millions of people fall victim to digital scams — fake bank SMS, phishing emails, fraudulent links, and OTP fraud. Most people **can't tell** if a message is real or fake until it's too late.

## 💡 Our Solution

**ScamShield AI** uses Google's Gemini AI to instantly analyze any suspicious message, email, or URL and tell you:
- 🔴 How likely it is a scam (probability %)
- ⚠️ The risk level (Low / Medium / High)
- 🎯 The type of scam detected
- 📋 Clear explanation + red flag indicators

---

## ✨ Features

- 🔍 **Real-time Scam Scanning** — Paste any message and get instant AI analysis
- 📊 **Threat Dashboard** — Visualize scam trends and patterns over time
- 📚 **Learn About Scams** — Educational hub covering all scam types
- 🚩 **Report Scams** — Community-driven scam reporting
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop
- 🌐 **Multi-platform Support** — Analyze SMS, Email, Website URLs, Social Media

---

## 🖥️ Screenshots

> _Add screenshots here after deployment_

| Home / Scanner | Scan Results | Threat Dashboard |
|---|---|---|
| _(screenshot)_ | _(screenshot)_ | _(screenshot)_ |

---

## 🗂️ Project Structure

```
GoogleHack2026/
├── backend/                  # Express.js API server
│   ├── server.js             # Main server + Gemini AI integration
│   ├── .env                  # API keys (not committed)
│   └── package.json
│
├── frontend/                 # React application
│   ├── src/
│   │   ├── pages/            # Home, ScamDetection, Dashboard, etc.
│   │   ├── components/       # Layout, AuthModal
│   │   └── lib/db.js         # localStorage data service
│   ├── .env                  # Frontend env vars
│   └── package.json
│
├── .gitignore                # Root protection
├── package.json              # Root scripts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey)

---

### 1. Clone the repo

```bash
git clone https://github.com/preetam72/GoogleHack2026.git
cd GoogleHack2026
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:
```
GEMINI_API_KEY=your_api_key_here
```

Start the server:
```bash
npm start          # production
npm run dev        # development (auto-restarts on save)
```

✅ Backend runs at: `http://localhost:3000`

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend runs at: `http://localhost:5173`

---

## 🔌 API Reference

### `POST /scan`

Analyzes a message for scam indicators using Gemini AI.

**Request:**
```json
{
  "message": "URGENT: Your bank account has been locked. Click here to verify."
}
```

**Response:**
```json
{
  "result": "Scam Probability: 97%\nRisk Level: High\nScam Type: Phishing\nExplanation: ...\nIndicators:\n- Urgency language\n- Suspicious link\n- Impersonates bank"
}
```

---

## 🛠️ Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 19, Vite 8, React Router 7    |
| Backend  | Node.js, Express 5                  |
| AI       | Google Gemini 1.5 Flash             |
| Charts   | Recharts                            |
| Icons    | Lucide React                        |
| Storage  | localStorage (client-side)          |

---

## ⚙️ Environment Variables

### `backend/.env`
| Variable         | Description                |
|------------------|----------------------------|
| `GEMINI_API_KEY` | Your Google Gemini API key |

### `frontend/.env`
| Variable       | Description                                      |
|----------------|--------------------------------------------------|
| `VITE_API_URL` | Backend URL (default: `http://localhost:3000`)   |

---

## 🔒 Security

- `.env` files are protected by `.gitignore` and **never committed**
- API keys are server-side only — never exposed to the browser
- CORS enabled on backend for controlled access

---

## 🏗️ Future Improvements

- [ ] User authentication (Firebase / OAuth)
- [ ] Database integration (Firestore / MongoDB)
- [ ] Browser extension for real-time link scanning
- [ ] WhatsApp / Telegram bot integration
- [ ] Multi-language scam detection

---

## 👨‍💻 Built By

Built with ❤️ for **Google Hackathon 2026**

> _Protecting digital citizens, one message at a time._
