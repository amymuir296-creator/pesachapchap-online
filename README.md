# NexusAI - Modern SaaS & Tech Landing Page

A sleek, responsive, high-converting SaaS landing page built with **React 18**, **Vite**, **Tailwind CSS**, and **Lucide Icons**.

## 🚀 Features

- **Hero Section**: Dynamic announcement badge, bold value proposition, CTA buttons with micro-interactions, live node status indicator, floating dashboard preview, and social proof metrics.
- **Interactive Sandbox & Demo**:
  - **Agent Workflow Pipeline**: Visual multi-step DAG with interactive simulation triggers.
  - **Real-Time Telemetry & FinOps**: Interactive workload slider (1k–50k req/min) and semantic cache ratio slider dynamically calculating net annual cost savings and latency reduction.
  - **AI Prompt Synthesizer**: Workload preset selector with real-time streaming output simulator and one-click code copy.
- **Feature Deep Dive Grid**: High-impact cards with custom gradients, category tags, Lucide icons, and 2-line SDK integration snippet.
- **Interactive Pricing Matrix**:
  - Monthly vs. Annual billing toggle with 25% discount calculation.
  - 3 tiered plans (Developer, Team & Growth, Enterprise).
  - Interactive **Team ROI Calculator** estimating monthly savings in dollars and reclaimed engineering hours based on team size.
- **Testimonials Section**: Quotes from CTOs and Principal Architects, star ratings, and key business impact metrics.
- **FAQ Accordion**: Expandable Q&A covering technical architecture, zero-retention privacy, and migration.
- **Lead Capture & Bottom CTA**: High-converting email capture bar with confetti celebration upon submission.
- **Interactive Auth Modal**: Multi-tab "Start Free Trial" and "Sign In" modal with validation and feedback.
- **Responsive Navigation & Mobile Drawer**: Sticky blur navbar with smooth scrolling anchors and mobile menu.

---

## 🛠️ Quick Start

### 1. Start Development Server
```bash
npm run dev
```
The application will start at `http://localhost:3000` (or the next available port).

### 2. Build for Production
```bash
npm run build
```
Creates an optimized production bundle inside the `dist/` directory.

### 3. Preview Production Build
```bash
npm run preview
```

---

## 📁 Project Structure

```
├── index.html              # HTML entry point with fonts & metadata
├── package.json            # Scripts & dependencies
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind theme extensions & animations
├── postcss.config.js       # PostCSS plugins
└── src/
    ├── main.jsx            # React root mount
    ├── App.jsx             # Main application layout & modal states
    ├── index.css           # Tailwind base styles, mesh gradients & scrollbar
    ├── data/
    │   └── mockData.js     # Data for features, pricing, testimonials & FAQs
    └── components/
        ├── Navbar.jsx          # Sticky blur header & mobile drawer
        ├── Hero.jsx            # Hero section with dashboard preview
        ├── InteractiveDemo.jsx # 3-tab interactive playground & simulator
        ├── Features.jsx        # 6-card feature grid & SDK snippet
        ├── Pricing.jsx         # Pricing plans & ROI calculator
        ├── Testimonials.jsx    # Social proof & customer reviews
        ├── FAQ.jsx             # Accordion component
        ├── CTASection.jsx      # Bottom banner & email capture with confetti
        ├── Footer.jsx          # Complete links & operational status badge
        └── AuthModal.jsx       # Modal for free trial & login
```
