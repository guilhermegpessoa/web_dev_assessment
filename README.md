# Lincoln Nautilus Lease Page

A responsive, pixel-perfect vehicle specials page built using semantic HTML5, CSS3, and vanilla JavaScript based on provided Figma design mockups. This project was developed as part of a technical assessment.

## 🚀 **[Live Demo Link](https://guilhermegpessoa.github.io/web_dev_assessment/)**

## 📱 Features

- **Mobile-First Responsive Design:** Seamlessly scaling transitions from small mobile screen sizes up to full ultra-wide desktop monitors using fluid breakpoints.
- **Responsive Image Delivery:** Uses the HTML5 `<picture>` element to serve optimized assets specifically sized for mobile or desktop viewports, saving user bandwidth.
- **Typography Match:** Implements local custom `@font-face` bindings for premium Lincoln brand identity fonts (`Lincoln Miller Black` and `Lincoln Proxima Nova`).
- **Interactive Disclaimer Engine (Extra Credit):** Includes a completely custom accessibility-minded modal overlay triggered by the "Offer Details" link, featuring structural body-scroll locking and tactile keyboard `Esc` key integration.
- **Component-Driven Architecture:** Completely decoupled logic splitting content (`index.html`), presentation layers (`css/style.css`), and interaction handlers (`js/main.js`).

---

## 🛠️ Tech Stack & Architecture

- **Markup:** Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<picture>`)
- **Styling:** Vanilla CSS3 using modern CSS Grid for matrix pricing grids, Flexbox for cross-axis layout alignments, and media queries for responsive layouts.
- **Interactivity:** Lightweight Vanilla JavaScript (ES6+), avoiding heavy framework overhead for optimized loading speeds.

---

## 📂 Project Structure

```text
my-specials-page/
├── index.html          # Semantic layout markup structure
├── css/
│   └── style.css       # Layout styles, fonts, animations & responsive queries
├── js/
│   └── main.js         # Modal functionality and tactile interactions
└── assets/             # Exported media and layout visual files
    ├── fonts/          # Embedded local brand typography files (.otf)
    └── ...             # Desktop and mobile hero banners
```
