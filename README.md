# AI Wallet Simulator

Simulate autonomous AI agent transactions across 7 blockchain networks through the Open Wallet Standard (OWS) policy engine.

## Networks Supported
- Ethereum · Solana · BNB Chain · Arbitrum · Base · Avalanche · Polygon

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2 — GitHub + Vercel Dashboard
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Vercel auto-detects Vite — click **Deploy**

### Option 3 — Drag & Drop
```bash
npm run build
```
Then drag the `dist/` folder to [vercel.com/new](https://vercel.com/new).

## Build
```bash
npm run build   # outputs to dist/
npm run preview # preview production build locally
```
