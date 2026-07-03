# Sah Dams Plumbing Solution

> Lagos's most trusted plumbing company — same-day leak fixes, borehole drilling, drain clearing, and 24/7 emergency callouts across Lagos.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://sah-dams-plumbing-solution.vercel.app)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?logo=vite)](https://vite.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

---

## 🔧 About

**Sah Dams Plumbing Solution** is a professional one-page marketing website for a Lagos-based plumbing company. It showcases the company's services, coverage areas, maintenance plans, testimonials, and provides a quote request form.

### Key Features

- **Hero Slideshow** — auto-advancing full-screen imagery with a Ken Burns zoom effect
- **Services Catalogue** — tabbed by category: Residential, Water Supply, Waste & Sewage, Commercial, Specialty, Emergency
- **Why Us Section** — six trust signals including COREN licensing and 12-month warranty
- **How It Works** — 5-step process from first call to warranty
- **Maintenance Plans** — Residential / Commercial / Industrial pricing cards
- **Before & After Gallery** — interactive drag-slider comparing job sites
- **Testimonials** — auto-rotating customer reviews
- **Service Areas** — all covered Lagos neighbourhoods listed
- **Contact Form** — validated quote-request form with urgency selector
- **24/7 Sticky CTA** — WhatsApp and phone links always visible

---

## 🚀 Tech Stack

| Layer | Tool |
|---|---|
| UI Framework | React 18 |
| Bundler | Vite 6 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Fonts | Fraunces, Plus Jakarta Sans, Geist Mono (Google Fonts) |
| Package Manager | npm / pnpm |
| Deployment | Vercel |

---

## 📦 Getting Started

### Prerequisites

- Node.js 18+
- npm (or pnpm)

### Install

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Opens at `http://localhost:5173`

### Production Build

```bash
npm run build
```

Output is in the `dist/` folder.

### Preview Production Build Locally

```bash
npm run preview
```

---

## 🌐 Deployment (Vercel)

The project is pre-configured for Vercel via [`vercel.json`](./vercel.json):

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **SPA rewrites:** All routes → `index.html`

**Steps to deploy:**

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import the GitHub repository
4. Vercel auto-detects Vite — click **Deploy**

No environment variables are required for the base site.

---

## 📁 Project Structure

```
sah-dams-plumbing-solution/
├── index.html              # HTML entry point (SEO meta tags)
├── vercel.json             # Vercel deployment config
├── vite.config.ts          # Vite + Tailwind config
├── package.json
└── src/
    ├── main.tsx            # React entry point
    ├── app/
    │   ├── App.tsx         # Main single-page component
    │   └── components/     # Sub-components (if any)
    └── styles/
        ├── index.css       # Global styles
        ├── fonts.css       # Font imports
        ├── globals.css     # Base global CSS
        └── theme.css       # Design token CSS variables
```

---

## 📞 Business Contact

| Detail | Value |
|---|---|
| Phone | +234 803 000 0000 |
| WhatsApp | [wa.me/2348030000000](https://wa.me/2348030000000) |
| Email | info@sahdamsplumbing.com.ng |
| Address | 12 Orchid Road, Lekki Phase 2, Lagos |

---

## 📄 License

Private — all rights reserved by Sah Dams Plumbing Solution.