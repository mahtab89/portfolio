<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=32&duration=2800&pause=2000&color=6366F1&center=true&vCenter=true&width=940&lines=Hey+there%2C+I'm+Mahtab+Yasin+%F0%9F%91%8B;Creative+Developer+%7C+AI+%26+ML+Student;Building+3D+Interactive+Experiences" alt="Typing SVG" />

<br/>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Three.js-r183-000000?style=for-the-badge&logo=three.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-FF0055?style=for-the-badge&logo=framer&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" />
</p>

<p>
  <img src="https://img.shields.io/badge/license-MIT-22D3EE?style=flat-square" />
  <img src="https://img.shields.io/badge/PRs-welcome-8B5CF6?style=flat-square" />
  <img src="https://img.shields.io/badge/status-live-22c55e?style=flat-square" />
</p>

</div>

---

## ✨ About the Project

This is my **personal 3D portfolio website** — built from scratch as a 1st-year CSE (AI & ML) student at GITA Autonomous College, Bhubaneswar. It's more than a portfolio; it's a playground where I explore the creative edge of modern web development — blending interactive 3D graphics, fluid animations, and clean design into one immersive experience.

> *"Clean code, bold ideas, and a love for things that move."*

---

## 🚀 Live Demo

> 🔗  *(currently not available)*

---

## 🖼️ Preview

<div align="center">

| Hero Section | Skills Section |
|:-:|:-:|
| *3D floating mesh + typewriter animation* | *Animated skill bars + particle backdrop* |

</div>

---

## 🎯 Features

- 🌐 **Fully Responsive** — looks stunning on all screen sizes
- 🎨 **Custom Cursor** — smooth, interactive cursor that responds to hover
- 🔢 **Typewriter Effect** — role titles cycle with a natural typing animation
- 🌀 **Three.js / React Three Fiber Scenes** — interactive 3D backgrounds on Hero, About & Skills sections
- ⚡ **Framer Motion** — scroll-triggered animations, stagger effects, and page transitions
- 💎 **Glassmorphism UI** — frosted-glass cards with glowing accents
- 📊 **Animated Skill Bars** — smooth progress bars that trigger on scroll
- 📬 **Contact Form** — built-in email contact form
- 📜 **Scroll Progress Bar** — visual page scroll indicator
- 🌌 **Particle Background** — ambient tsParticles across the site

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| **Frontend Framework** | React 19, Vite 7 |
| **3D Graphics** | Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`) |
| **Animations** | Framer Motion, GSAP |
| **Styling** | Tailwind CSS v4, Vanilla CSS |
| **Particles** | tsParticles, `@tsparticles/react` |
| **Tooling** | ESLint, PostCSS, Autoprefixer |

---

## 📁 Project Structure

```
portfolio/
├── public/               # Static assets
├── src/
│   ├── animations/       # Reusable animation variants
│   ├── assets/           # Images & media
│   ├── components/       # UI components
│   │   ├── Hero.jsx          # Landing section with typewriter
│   │   ├── About.jsx         # Bio, stats, tech tags
│   │   ├── Skills.jsx        # Animated skill bars
│   │   ├── Projects.jsx      # GitHub projects showcase
│   │   ├── Contact.jsx       # Contact form
│   │   ├── Navbar.jsx        # Sticky navigation
│   │   ├── Footer.jsx        # Footer
│   │   ├── CustomCursor.jsx  # Cursor override
│   │   ├── ScrollProgress.jsx# Scroll indicator
│   │   └── ParticlesBackground.jsx
│   ├── scenes/           # Three.js / R3F 3D scenes
│   │   ├── HeroScene.jsx
│   │   ├── AboutScene.jsx
│   │   └── SkillsScene.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css         # Global design tokens & utilities
├── index.html
├── vite.config.js
└── package.json
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js `>=18`
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/mahtab89/portfolio.git

# 2. Navigate into the project
cd portfolio

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. 🎉

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🧩 Sections

| Section | Description |
|---|---|
| **Hero** | Full-screen 3D scene with typewriter role animation and CTA buttons |
| **About** | Personal bio, floating 3D card, stats grid, and tech tag cloud |
| **Skills** | Progress bars across 4 categories (Web, Mobile, 3D/Creative, Tools) |
| **Projects** | Live GitHub project cards fetched/showcased with links |
| **Contact** | Email contact form with form validation |

---

## 🎨 Design Highlights

- **Color Palette**: Dark space background (`#050816`) with indigo/violet/cyan gradient accents
- **Typography**: Custom CSS font stack with tight tracking and bold headings
- **Glassmorphism**: `backdrop-filter: blur()` + subtle borders for card depth
- **Motion**: Spring physics animations, scroll-triggered entrances, and infinite floating elements

---

## 📬 Contact

<p align="center">
  <a href="https://github.com/mahtab89">
    <img src="https://img.shields.io/badge/GitHub-mahtab89-181717?style=for-the-badge&logo=github" />
  </a>
  &nbsp;
  <a href="mailto:your-email@example.com">
    <img src="https://img.shields.io/badge/Email-Say_Hello!-6366F1?style=for-the-badge&logo=gmail&logoColor=white" />
  </a>
</p>

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

Made with ❤️ and way too much `Three.js` by **Mahtab Yasin**

<sub>⭐ If you liked this, drop a star — it means a lot to a 1st-year student!</sub>

</div>
