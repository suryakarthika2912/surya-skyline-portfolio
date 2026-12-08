# 🌆 SURYA SKYLINE – Personal Developer Portfolio

A futuristic personal developer portfolio inspired by a digital city skyline, showcasing my journey as an Artificial Intelligence and Machine Learning student and aspiring software engineer.

---

## 🧭 Project Overview

**SURYA SKYLINE** (*The Personal Developer City*) is a single-page React portfolio designed with a deep midnight-navy, cyan neon, metallic silver, and subtle gold visual identity. Each section represents a district in the skyline—from a procedural Three.js night-city backdrop in the hero to glassmorphic cards for education, technical skills, projects, verified milestones, and direct contact.

---

## 👨‍💻 About Me

- **Name:** Surya
- **Education:** B.E. Artificial Intelligence and Machine Learning
- **Institution:** KGiSL Institute of Technology, Coimbatore, Tamil Nadu
- **Interests:** Artificial Intelligence, Machine Learning, Data Science, and Software Development
- **Goal:** To become a successful software engineer and build meaningful real-world applications.

---

## 🏙️ Portfolio Sections

| # | Section | Title | Description |
| :-: | :--- | :--- | :--- |
| 01 | **Home** | `SURYA SKYLINE` | Procedural Three.js night-city skyline backdrop, introduction, animated headline (`"Learning with curiosity. Building with purpose."`), CTAs, and scroll cue. |
| 02 | **About** | `Beyond the Code` | Education card, career goals, technical interests, and a developer journey timeline of confirmed milestones. |
| 03 | **Skills** | `Technology District – Tools Behind My Ideas` | Categorized stack covering Programming Languages, CS Fundamentals, AI & Data, Database Technologies, Web Development, and Developer Tools. |
| 04 | **Projects** | `Innovation District – Things I've Built` | Project cards distinguishing live deployed applications and active builds with technology chips and external links. |
| 05 | **Achievements** | `Achievements – The Milestone Tower` | Four-tier milestone layout covering Academic Achievements, Certifications, Technical Events & Workshops, and Learning Milestones. |
| 06 | **Contact** | `Beyond the Skyline` | Direct Email, LinkedIn, and GitHub cards, email call-to-action, and minimal footer (`Designed & Built by Surya`). |

---

## 🚀 Featured Projects

### 1. University Admission Chatbot
- **Description:** A chatbot designed to answer KGiSL Institute of Technology admission-related queries.
- **Tech Stack:** `Flask` · `PostgreSQL` · `SQLAlchemy` · `Google Gemini`
- **Links:** [Live App](https://university-admission-chatbot-nmux.onrender.com) · [GitHub Repository](https://github.com/suryakarthika2912/university-admission-chatbot)

### 2. Smart Study Buddy
- **Description:** A smart study assistance project built with Python and SQLite.
- **Tech Stack:** `Python` · `SQLite`
- **Links:** [Live Demo](https://smart-study-buddy-1-6y28.onrender.com/) · [GitHub Repository](https://github.com/suryakarthika2912/smart-study-buddy)

### 3. GlowSync AI
- **Description:** A project built using Python and Flask.
- **Tech Stack:** `Python` · `Flask`
- **Links:** [View on GitHub](https://github.com/suryakarthika2912/GlowSync-AI)

---

## 🏆 Certifications and Achievements

- **NPTEL Elite – Mobile Virtual Reality and Artificial Intelligence (71%)**
  - **Institution:** Indian Institute of Technology Mandi (IIT Mandi)
  - **Breakdown:** Online Assignments: `16.67/25` · Proctored Exam: `54/75` · Consolidated Score: `71%`
  - **Details:** `4 weeks` · `August–September 2026` · `2` Credits
- **AI in the Real World: From Data to Decision** *(Workshop)*
  - **Organizer:** Tamil Nadu Technology Hub (iTNT Hub) in collaboration with Rolls-Royce
  - **Date:** October 1, 2026 · **Recognition:** Certificate of Completion
  - **Post:** [View on LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7515987693101703168/)

---

## 🛠️ Tech Stack

- **React** (`^19.3.1`) — Component-based UI architecture
- **Vite** (`^8.4.0`) — Fast development server and production bundler
- **Tailwind CSS** (`^4.3.5` with `@tailwindcss/vite`) — Utility-first styling and custom `@theme` tokens
- **Framer Motion** (`^15.0.2`) — Entrance, layout, and viewport animations with `MotionConfig reducedMotion="user"`
- **Three.js** (`^0.187.0`) — Procedural 3D graphics engine
- **React Three Fiber** (`^9.8.2` + `@react-three/drei`) — Declarative 3D night-skyline canvas
- **Lucide React** (`^1.89.0`) — Crisp UI iconography
- **Oxlint** (`^1.94.0`) — Fast code linting

---

## ✨ Features

- **Procedural 3D Night Skyline:** Instanced Three.js towers, cyan/gold architectural trims, horizon grid, sparkles, subtle pointer parallax, an instant SVG fallback, and an error boundary.
- **Performance-Minded Loading:** `SkylineThreeScene` is code-split and lazily loaded via `React.lazy` and `Suspense`.
- **Responsive Navigation:** Fixed glassmorphic navbar with active section pill indicator, `IntersectionObserver` scroll tracking, smooth scrolling, and an animated mobile navigation drawer.
- **Glassmorphism & Motion:** Reusable `GlassCard`, `SectionHeader`, `JourneyTimeline`, `SkillChip`, `ProjectCard`, and `MilestoneTowerCard` components.
- **Accessible & Reduced-Motion Aware:** Semantic landmarks (`header`, `main`, `footer`), `focus-visible` outlines, safe external links (`target="_blank" rel="noopener noreferrer"`), and `prefers-reduced-motion` support.

---

## 💻 Installation and Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)
- `npm`

### Steps

1. **Clone the repository and enter the project directory:**
   ```bash
   git clone <repository-url>
   cd surya_portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Run linter and production build:**
   ```bash
   npm run lint
   npm run build
   ```

5. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

---

## 📁 Project Structure

```text
surya_portfolio/
├── public/
│   ├── favicon.svg
│   └── images/
│       └── certificates/
│           └── nptel-mobile-vr-ai.jpeg
├── src/
│   ├── assets/
│   │   └── .gitkeep
│   ├── components/
│   │   ├── BrandMark.jsx
│   │   ├── Button.jsx
│   │   ├── Container.jsx
│   │   ├── GlassCard.jsx
│   │   ├── JourneyTimeline.jsx
│   │   ├── MilestoneTowerCard.jsx
│   │   ├── NavigationToast.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── SkillChip.jsx
│   │   ├── SkylineCanvas.jsx
│   │   └── SkylineThreeScene.jsx
│   ├── constants/
│   │   └── navigation.js
│   ├── data/
│   │   └── achievements.js
│   ├── sections/
│   │   ├── AboutSection.jsx
│   │   ├── AchievementsSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectsSection.jsx
│   │   └── SkillsSection.jsx
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── .oxlintrc.json
├── index.html
├── package.json
└── vite.config.js
```

---

## 📬 Contact Information

- **Email:** [suryakarthika2912@gmail.com](mailto:suryakarthika2912@gmail.com)
- **LinkedIn:** https://www.linkedin.com/in/surya-karthika-487b81377/
- **GitHub:** https://github.com/suryakarthika2912
