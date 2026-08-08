<div align="center">

# ECHOES

**Emotional Alchemy: Transform Pain into Art**

[![License](https://img.shields.io/badge/License-MIT-gold.svg)](LICENSE)

[Demo](https://github.com/user-attachments/assets/dca9c09e-d6b7-49f8-bde1-72b8514a56e0)

</div>

## About

ECHOES is a premium emotional wellness experience that transforms difficult emotions into art through AI-guided reflection. It combines therapeutic journaling with creative visualization, helping users process grief, heartbreak, regret, anxiety, and other complex emotions.

## Key Features

- **Multi-Modal Input** – Express yourself through text, voice recordings, images, drawings, or documents.
- **AI-Powered Transformation** – Google Gemini generates personalized reflections, rituals, and visual metaphors.
- **Visual Alchemy** – Create abstract SVG artwork inspired by your emotional journey.
- **Transformation Rituals** – Receive symbolic exercises designed to encourage emotional release.
- **Emotional Arc Visualization** – Visualize emotional patterns across your narrative.
- **Multi-Language Support** – Available in English, Spanish, French, and German.
- **Accessibility First** – WCAG 2.1 compliant with reduced motion, high contrast, keyboard navigation, and screen reader support.
- **Privacy-Focused** – No server-side storage of journal content.
- **Progressive Web App (PWA)** – Install and use ECHOES like a native application.

# Getting Started

## Prerequisites

- Node.js 18 or later
- A Gemini API key from Google AI Studio (users provide their own key)

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Wydoinn/Echoes.git
cd ECHOES
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Open the application

```
http://localhost:3000
```

### 5. Configure your API Key

Open **Settings → API Key**, then paste your Gemini API key.

# API Key Setup

ECHOES follows a **BYOK (Bring Your Own Key)** approach.

1. Generate a free API key from Google AI Studio.
2. Open **Settings** inside ECHOES.
3. Select **API Key**.
4. Paste your Gemini API key.
5. The key is validated and stored locally in your browser.

With BYOK enabled, requests are sent **directly from your browser to Google's Gemini API**. Your API key is never stored on ECHOES servers.

Alternatively, you can configure a server-side `GEMINI_API_KEY` using `.env.example` and use the `/api/gemini` proxy. In this mode, the API key remains on your server and is never exposed to clients.

### API Tier Detection

**Free Tier**

- 15 requests per minute
- 1,500 requests per day

**Paid Tier**

- Higher rate limits
- Priority access

# Deployment

## Vercel

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. (Optional) Configure:
   - `GEMINI_API_KEY`
   - `ALLOWED_ORIGIN`
4. Deploy.

The included `vercel.json` automatically configures routing, security headers, and build settings.

# Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 7 |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion |
| AI | Google Gemini API |
| Internationalization | i18next |
| PDF Export | jsPDF |
| Testing | Vitest + Testing Library |
| Deployment | Vercel |

# Project Structure

```text
ECHOES/
├── api/
│   └── gemini.ts
├── src/
│   ├── App.tsx
│   ├── index.tsx
│   ├── index.css
│   ├── types.ts
│   ├── components/
│   ├── i18n/
│   ├── screens/
│   ├── services/
│   ├── utils/
│   └── tests/
├── public/
└── vercel.json
```

# Features

## Emotional Categories

- Unsent Message
- Grief & Loss
- Broken Bonds
- Regret & Guilt
- Self-Forgiveness
- Identity & Confusion

## AI Response Styles

- **Poetic** – Symbolic and metaphorical.
- **Direct** – Clear and practical.
- **Therapeutic** – Warm and psychologically informed.
- **Spiritual** – Mindful and reflective.

## Accessibility

- Skip-to-content navigation
- Reduced motion support
- High contrast mode
- Screen reader support
- Keyboard navigation
- Visible focus indicators

# Privacy & Security

- No server-side storage of journal content.
- Real-time processing with immediate data disposal.
- Local-only session history stored in `localStorage`.
- BYOK by default for direct communication with Google's Gemini API.
- Optional server-side proxy using `GEMINI_API_KEY`.
- No analytics or tracking of emotional content.

# Crisis Support

ECHOES is **not a substitute for professional mental health care**.

If you are experiencing a mental health crisis, please contact your local emergency services or an appropriate crisis support organization.

For users in the United States:

- National Suicide & Crisis Lifeline: **988**
- Crisis Text Line: Text **HOME** to **741741**

International resources:

https://www.iasp.info/resources/Crisis_Centres/

# License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

<div align="center">

**Made with care for emotional healing**

*Transform your pain. Release your echoes.*

</div>
