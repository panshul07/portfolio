# Panshul Gade — Portfolio

A premium, award-winning personal portfolio website built with React, Tailwind CSS, and modern web animations.

![Dark Mode](https://img.shields.io/badge/theme-dark_mode-0a0f1e)
![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite)

---

## ✨ Features

- **Particle field** with connecting lines in the hero
- **Cursor-tracking glow** effect across the page
- **Scroll-reveal animations** with directional variants
- **Typing animation** cycling through roles
- **Animated skill bars** with hover highlights
- **Animated stat counters** on scroll
- **Magnetic buttons** that follow your cursor
- **Timeline** with color-coded experience entries
- **Expandable project cards** with gradient headers
- **Glassmorphism** cards throughout
- **Scroll progress bar** at the top
- **Mobile responsive** navigation
- **Noise texture overlay** for premium feel
- **Custom scrollbar** styling
- **SEO-ready** meta tags and Open Graph

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Navigate into the project
cd panshul-gade-portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The site will open at **http://localhost:3000**

### Build for Production

```bash
# Build optimized static files
npm run build

# Preview production build locally
npm run preview
```

The built files will be in the `dist/` folder.

---

## 📁 Project Structure

```
panshul-gade-portfolio/
├── index.html                  # Entry HTML with fonts & meta
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind theme & extensions
├── postcss.config.js           # PostCSS plugins
├── src/
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # Root component
│   ├── index.css               # Global styles & Tailwind
│   ├── data/
│   │   └── portfolioData.js    # All resume content (single source)
│   ├── hooks/
│   │   └── useAnimations.js    # Custom React hooks
│   └── components/
│       ├── UI.jsx              # Shared utility components
│       ├── Navbar.jsx          # Navigation & scroll progress
│       ├── Hero.jsx            # Hero section
│       ├── About.jsx           # About section
│       ├── Skills.jsx          # Skills & tech stack
│       ├── Experience.jsx      # Experience timeline
│       ├── Projects.jsx        # Featured projects
│       ├── Certifications.jsx  # Certifications grid
│       └── Contact.jsx         # Contact CTA & footer
└── README.md
```

---

## 🎨 Customization

### Update Your Info

Edit `src/data/portfolioData.js` — this is the **single source of truth** for all content:

- `personalInfo` — name, title, email, links, bio
- `stats` — hero stats
- `skillCategories` — skill bars and categories
- `experiences` — timeline entries
- `projects` — project cards
- `certifications` — cert grid

### Colors & Theme

Edit `tailwind.config.js` and `src/index.css`:

- CSS variables in `:root` control primary colors
- Tailwind theme extends fonts and custom animations
- Gradient definitions are inline in components

---

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for auto-deploys.

### Netlify

```bash
# Build first
npm run build

# Deploy dist folder
npx netlify-cli deploy --prod --dir=dist
```

Or drag-and-drop the `dist/` folder at [netlify.com](https://netlify.com).

### GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

npm run build
npm run deploy
```

### Any Static Host

Just run `npm run build` and upload the `dist/` folder to any static hosting:
Cloudflare Pages, Firebase Hosting, AWS S3, Railway, Render, etc.

---

## 📄 License

Personal portfolio — feel free to fork and customize for your own use.

---

Built with ❤️ by Panshul Gade
