# BizProBot — AI Receptionist Platform

A full-stack platform for managing AI voice receptionists powered by Retell AI. Built for agencies serving contractors, roofers, and home service businesses.

## What It Does

- **Admin dashboard** — manage all your clients and their AI agents in one place
- **Auto-provisions Retell AI agents** — add a client, their voice agent is created automatically
- **Call logs & transcripts** — see every call, duration, and outcome
- **MRR tracking** — monitor subscription revenue across all clients
- **Stripe integration** — track client subscription status

## Tech Stack

- **Frontend:** React + Tailwind CSS + shadcn/ui
- **Backend:** Node.js + Express
- **Database:** SQLite + Drizzle ORM
- **AI Voice:** Retell AI
- **Payments:** Stripe

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set environment variables
Create a `.env` file in the root:
```
RETELL_API_KEY=your_retell_api_key_here
STRIPE_SECRET_KEY=your_stripe_secret_key_here
```

You can also set these from the Settings page inside the app.

### 3. Run in development
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
node dist/index.cjs
```

## Project Structure

```
receptionistai/
├── client/          # React frontend
│   └── src/
│       ├── pages/   # Dashboard, Clients, Settings
│       └── components/
├── server/          # Express backend
│   ├── routes.ts    # API endpoints
│   ├── retell.ts    # Retell AI integration
│   ├── storage.ts   # Database queries
│   └── seed.ts      # Demo data
└── shared/
    └── schema.ts    # Database schema
```

## Deploying

Works on any Node.js host:
- **Railway** — recommended, free tier available
- **Render** — free tier available
- **DigitalOcean App Platform**
- **VPS** (DigitalOcean Droplet, Linode)

## Getting Your Retell API Key

1. Sign up at [retellai.com](https://retellai.com)
2. Go to Dashboard → API Keys
3. Paste into the Settings page of this app

---

Built with [Perplexity Computer](https://perplexity.ai)
