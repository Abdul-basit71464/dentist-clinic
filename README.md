# 🦷 DentCare Clinic — Premium Dental Landing Page

> **University Semester Project**
> **Student:** Abdul Basit
> **Course:** Web Development
> **Tech Stack:** HTML5 · CSS3 · JavaScript (Vanilla)

---

## 📋 Project Overview

DentCare Clinic is a fully responsive, premium dental clinic landing page built with pure HTML5, CSS3, and vanilla JavaScript — no frameworks, no Bootstrap, no React. It demonstrates modern front-end development techniques including CSS custom properties, Flexbox/Grid layouts, Intersection Observer animations, and accessible, semantic markup.

---

## 🗂️ Folder Structure

```
Dentist-Clinic/
│
├── index.html          ← Main HTML file (all sections)
│
├── css/
│   └── style.css       ← All styles (24 organized sections)
│
├── js/
│   └── script.js       ← All interactivity (16 organized sections)
│
├── images/             ← Local image assets (Unsplash CDN used by default)
│
├── favicon/
│   └── favicon.svg     ← SVG favicon
│
└── README.md           ← This file
```

---

## 🌟 Features

### Design
- Modern, premium healthcare aesthetic
- White, blue (#1a73e8) and cyan (#00bcd4) palette
- Poppins font via Google Fonts
- CSS custom properties (design tokens) for easy theming
- Glassmorphism navbar (on scroll)
- Soft shadows and rounded cards
- Gradient text and gradient buttons
- Subtle background shapes and decorative elements

### Sections (12 total)
| # | Section | Description |
|---|---------|-------------|
| 1 | **Sticky Navbar** | Logo, links, CTA button, hamburger |
| 2 | **Hero** | Headline, floating cards, dual CTA buttons |
| 3 | **About** | Mission, vision, why-choose-us checklist |
| 4 | **Services** | 8 service cards with hover effects |
| 5 | **Statistics** | Animated counters (10+, 5000+, 25+, 15000+) |
| 6 | **Doctors** | 4 doctor cards with social icon overlay |
| 7 | **Pricing** | 3-tier plans, middle card featured/highlighted |
| 8 | **Testimonials** | Auto-play slider with swipe + keyboard support |
| 9 | **FAQ** | Accordion with smooth open/close animation |
| 10 | **Appointment** | Validated booking form with live error feedback |
| 11 | **Contact** | Info cards + Google Maps embed + social icons |
| 12 | **Footer** | Links, services, contact, social, copyright |

### JavaScript Features
- ⏳ Page loading animation (minimum 900ms display)
- 📌 Sticky navbar with scroll-triggered glassmorphism
- ☰ Mobile slide-in menu with overlay backdrop
- 🔢 Counter animation with easeOutQuad easing + comma formatting
- 🎠 Testimonial slider (auto-play, prev/next, dots, swipe, keyboard)
- ❓ FAQ accordion (one open at a time, aria-expanded)
- 📅 Appointment form with field-level validation + loading state
- 🔔 Toast notifications (success/error)
- 👁️ Scroll spy — active nav link highlights
- ⬆️ Scroll-to-top button (appears after 400px scroll)
- 🎞️ Scroll-triggered CSS animations via IntersectionObserver

### Responsive Breakpoints
| Breakpoint | Layout |
|-----------|--------|
| `> 1024px` | Full desktop grid |
| `≤ 1024px` | Tablet: 2-col services, hidden FAQ image |
| `≤ 768px`  | Mobile: single column, slide-in nav |
| `≤ 480px`  | Small mobile: all single column |

### Accessibility
- Semantic HTML5 elements (`<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`)
- ARIA roles and labels throughout
- `aria-expanded` on accordion and hamburger
- `aria-live` on toast notifications
- `:focus-visible` outlines for keyboard users
- `prefers-reduced-motion` media query respected
- `alt` text on all images
- Color contrast meets WCAG AA

---

## 🚀 Getting Started

### Option 1 — Open directly
Just double-click `index.html` — no build step, no server needed.

### Option 2 — Live Server (recommended)
If you use VS Code, install the **Live Server** extension, then right-click `index.html` → **Open with Live Server**.

### Option 3 — Python HTTP server
```bash
# Python 3
python -m http.server 5500
# then open http://localhost:5500
```

---

## 🔧 Customization Guide

### Change the clinic name
Search and replace `DentCare` in `index.html` with your clinic name.

### Change colors
Edit the CSS custom properties at the top of `style.css`:
```css
:root {
  --primary:  #1a73e8;   /* main blue */
  --accent:   #00bcd4;   /* cyan accent */
  --dark:     #0f1c3f;   /* dark headings */
}
```

### Change images
Replace the Unsplash URLs in `index.html` with your own image paths:
```html
<img src="images/your-photo.jpg" alt="Description" />
```

### Connect the form to a real backend
In `js/script.js`, find the `initAppointmentForm` function and replace the `setTimeout` block with a real `fetch()` call:
```js
fetch('/api/appointments', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(Object.fromEntries(new FormData(form)))
})
.then(res => res.json())
.then(() => showToast('Appointment booked!', 'success'))
.catch(() => showToast('Something went wrong.', 'error'));
```

---

## 📦 External Dependencies (CDN — no install needed)

| Resource | URL |
|----------|-----|
| Google Fonts (Poppins) | fonts.googleapis.com |
| Font Awesome 6.5 | cdnjs.cloudflare.com |
| Hero & Doctor images | images.unsplash.com |

---

## 📄 License

This project is created for educational purposes as a university semester project.

---

## 👨‍💻 Author

**Abdul Basit**
University Semester Project — Web Development
