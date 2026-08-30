# InvisibleNet

**See the journey your data takes.**

An interactive educational simulation that visualizes how internet data travels from your device to a server and back. Built for a Prompt Engineering competition.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

- Full-screen hero with animated network background
- Interactive 9-stage network simulation with packet animations
- Start, pause, resume, reset controls with speed adjustment (0.5x / 1x / 2x)
- Live explanation panel with collapsible technical details
- Prompt engineering evolution timeline (V1 → V2 → Final)
- Responsive design (horizontal on desktop, vertical on mobile)
- Simulated network statistics (packets, hops, latency, packet loss)

## Tech Stack

- React + Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React icons

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── NetworkSimulation.jsx
│   ├── NetworkNode.jsx
│   ├── DataPacket.jsx
│   ├── SimulationControls.jsx
│   ├── StageExplanation.jsx
│   ├── NetworkStats.jsx
│   ├── PromptEngineering.jsx
│   ├── InvisibleToVisible.jsx
│   ├── ImpactSection.jsx
│   └── Footer.jsx
├── data/
│   └── simulationStages.js
├── hooks/
│   └── useSimulation.js
├── App.jsx
└── main.jsx
```

## Note

All network data displayed is **simulated for educational purposes** and does not represent actual network traffic.
