# InvisibleNet

**See the journey your data takes.**

An interactive educational simulation that visualizes how internet data travels from your device to a server and back. This project demonstrates the power of structured prompt engineering to transform complex technical concepts into engaging, programmatically usable educational experiences.

## 🌟 About

InvisibleNet makes the invisible visible. Every time you click a link or type a URL, your data embarks on a complex journey through routers, firewalls, ISPs, CDNs, load balancers, and servers. This simulation brings that journey to life with:

- **Real-time visualization** of data packets traveling through network infrastructure
- **Interactive controls** to pause, step through, and speed up the simulation
- **Dual-level explanations** - simple for beginners, technical for advanced users
- **Live statistics** showing packets, hops, latency, and packet loss
- **Responsive design** that works beautifully on desktop and mobile

This project was built for a Prompt Engineering competition to showcase how iterative prompt refinement can transform a vague question into structured, actionable data that powers interactive visualizations.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## ✨ Features

### Network Simulation
- **9-stage interactive journey** from device to server and back
- **Animated data packets** traveling through network nodes
- **Real-time stage explanations** with simple and technical views
- **Speed controls** (0.25x, 0.5x, 1x, 2x, 4x) for detailed or fast viewing
- **Step-by-step navigation** with forward/backward controls
- **Progress tracking** with visual progress bar

### Visual Elements
- **Animated network background** with particle effects
- **Dynamic node highlighting** showing active network components
- **Packet flow animations** in forward and reverse directions
- **Special animations** for DNS lookup, firewall checks, CDN routing, and load balancing
- **Server processing visualization** with multi-stage animation

### Educational Content
- **"Invisible → Visible" concept cards** explaining the core idea
- **Prompt engineering timeline** showing V1 → V2 → V3 → Final evolution
- **"Why Should We Care?" impact section** with real-world applications
- **Technical explanations** for each network stage
- **Pro tips** and "Did You Know?" facts

### User Experience
- **Fully responsive** - horizontal layout on desktop, vertical on mobile
- **Smooth animations** powered by Framer Motion
- **Cyber-themed design** with glowing effects and modern aesthetics
- **Accessible navigation** with smooth scrolling
- **Mobile menu** for smaller screens

## 🏗️ Tech Stack

- **React 19** - UI framework
- **Vite 8** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Playwright** - End-to-end testing

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Navigation with mobile menu
│   ├── Hero.jsx                # Landing section with network background
│   ├── NetworkSimulation.jsx   # Main simulation component
│   ├── NetworkNode.jsx          # Individual network node display
│   ├── DataPacket.jsx           # Packet animation components
│   ├── SimulationControls.jsx   # Playback controls (play, pause, speed)
│   ├── StageExplanation.jsx     # Current stage explanation panel
│   ├── NetworkStats.jsx         # Real-time statistics display
│   ├── ServerProcessing.jsx     # Server processing animation
│   ├── LoadingState.jsx         # Loading animation
│   ├── PromptEngineering.jsx   # Prompt evolution timeline
│   ├── InvisibleToVisible.jsx  # Core concept cards
│   ├── ImpactSection.jsx        # Real-world impact section
│   └── Footer.jsx               # Footer with credits
├── data/
│   └── simulationStages.js      # Simulation stage definitions
├── hooks/
│   └── useSimulation.js         # Simulation state management
├── assets/                      # Static assets
├── App.jsx                      # Main app component
├── main.jsx                     # React entry point
└── index.css                    # Global styles and Tailwind directives
tests/
└── e2e.test.mjs                 # Playwright end-to-end tests
```

## 🔧 Simulation Stages

The simulation visualizes 9 key stages of network data flow:

1. **Request Created** - Browser prepares HTTP request
2. **Packet Creation** - Data segmented into MTU-sized packets
3. **Router Forwarding** - NAT and routing table lookup
4. **Firewall Security** - Packet inspection and filtering
5. **ISP Network** - BGP routing through ISP infrastructure
6. **DNS Lookup** - Domain name to IP resolution
7. **CDN Edge** - Content caching at edge servers
8. **Internet Hops** - Multi-hop journey across internet routers
9. **Load Balancing** - Traffic distribution across servers
10. **Server Arrival** - Packet reassembly at destination
11. **Server Processing** - Request handling and response generation
12. **Response Return** - Data traveling back to user
13. **Complete** - Connection closure and page rendering

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run oxlint
```

### Testing

```bash
# Run end-to-end tests (requires dev server running on port 5173)
npx playwright test tests/e2e.test.mjs

# Run with UI
npx playwright test --ui
```

The test suite covers:
- Navigation between sections
- Simulation controls (start, pause, resume, reset, speed)
- Explanation panel interactions
- Network statistics display
- Full simulation completion
- Mobile menu functionality

### Linting

The project uses [oxlint](https://oxc.rs/) for fast linting:

```bash
npm run lint
```

## 🎨 Design System

The project uses a cyber-themed color palette defined in Tailwind CSS:

- **Primary**: Sky blue glow (`cyber-glow`)
- **Secondary**: Purple accent (`cyber-accent`)
- **Success**: Green (`cyber-green`)
- **Warning**: Pink (`cyber-pink`)
- **Background**: Dark cyber theme (`cyber-dark`, `cyber-darker`)

Custom animations include:
- Connection pulse effects
- Packet flow animations
- Node glow transitions
- Loading spinners
- Smooth scroll animations

## 📝 Prompt Engineering

This project demonstrates the evolution of prompt engineering:

**V1**: "Explain how internet data travels."
- Too general, no structure

**V2**: Added role definition and stage breakdown
- Better structure, still lacked quantitative data

**V3**: Added structured JSON output with quantitative fields
- Enabled programmatic visualization

**Final**: Combined role, task, structure, and data requirements
- Production-ready for interactive visualization

The key insight: **Structured prompting enables AI-generated information to become programmatically usable**, transforming text into interactive data structures.

## 🌐 Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Modern browsers with ES6+ support

## 📄 License

This project is open source and available for educational purposes.

## ⚠️ Disclaimer

All network data displayed is **simulated for educational purposes** and does not represent actual network traffic. The values shown (latency, hops, packet counts) are illustrative and not based on real network measurements.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## 📧 Contact

Built with ❤️ using React + Vite for educational purposes.
