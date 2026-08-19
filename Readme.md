# GODIMS AI Voice Support Agent

A real-time AI voice customer support agent built with **Python**, **VideoSDK Agents**, and the **Google Gemini Realtime API**. The agent handles customer calls, shares information about GODIMS services, and collects project leads automatically.

---

## Features

- Real-time AI voice conversation
- English & Hindi language support
- Professional, human-like customer support
- Service and pricing information on demand
- Automated lead collection (Name, Email, Phone, Budget, Service)
- Automatic call greeting and closing

---

## Tech Stack

| Component | Technology |
|---|---|
| Language | Python 3.11+ |
| Voice Agent Framework | VideoSDK Agents |
| AI Model | Google Gemini Realtime API |
| Concurrency | AsyncIO |
| Config Management | python-dotenv |

---

## Project Structure

```text
godims-voice-agent/
├── main.py
├── .env
├── requirements.txt
└── README.md
```

---

## Environment Variables

Create a `.env` file in the project root:

```env
GOOGLE_API_KEY=YOUR_GEMINI_API_KEY
VIDEOSDK_AUTH_TOKEN=YOUR_VIDEOSDK_TOKEN
ROOM_ID=YOUR_MEETING_ID
```

---

## Dependencies

`requirements.txt`:

```txt
videosdk-agents
python-dotenv
google-genai
aiohttp
```

---

## Setup Guide

### 1. Create a Virtual Environment

**Windows**
```bash
python -m venv .venv
```

**macOS / Linux**
```bash
python3 -m venv .venv
```

### 2. Activate the Virtual Environment

**Windows**
```bash
.venv\Scripts\activate
```

**macOS / Linux**
```bash
source .venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Agent

**Windows**
```bash
python main.py
```

**macOS / Linux**
```bash
python3 main.py
```

---

## Workflow

```text
Customer Call
      │
      ▼
VideoSDK Agent
      │
      ▼
Gemini Realtime API
      │
      ▼
Voice Response
      │
      ▼
Customer Support
      │
      ▼
Lead Collection
```

---

## Agent Responsibilities

1. Greet customers professionally
2. Ask for preferred language (English / Hindi)
3. Explain GODIMS services
4. Share pricing and project timelines
5. Collect customer requirements and contact details
6. End the call politely

---

## Website Voice Button (English/Bangla)

A ready-to-use `web/` folder is included with a simple "Talk to Support" button that connects visitors directly to this AI agent using their browser microphone — no phone number needed.

### Setup

1. Create a VideoSDK room (one-time or per session):
```bash
curl -X POST https://api.videosdk.live/v2/rooms \
  -H "Authorization: YOUR_VIDEOSDK_TOKEN" \
  -H "Content-Type: application/json"
```
Copy the `roomId` from the response.

2. Put that `roomId` in **two places**:
   - `web/config.js` → `ROOM_ID = "..."`
   - `.env` → `ROOM_ID=...`

3. Put your VideoSDK token in **two places**:
   - `web/config.js` → `TOKEN = "..."`
   - `.env` → `VIDEOSDK_AUTH_TOKEN=...`

4. Run the agent (as usual):
```bash
python3 main.py
```

5. Serve the website (in a separate terminal):
```bash
cd web
python3 -m http.server 8000
```

6. Open `http://localhost:8000` in a browser, click **Talk to Support**, allow microphone access, and start talking.

To publish this for real visitors, host the `web/` folder on any free static hosting (GitHub Pages, Netlify, Vercel) and keep `main.py` running on a server (Render/Railway) 24/7.
