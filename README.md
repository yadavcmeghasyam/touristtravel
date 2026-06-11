# Tourist Travel - React Project

This project was converted from plain HTML/CSS to a React + Vite application.
It contains two websites:
1. **Tourist Website** (`touristplace.html` → React)
2. **Portfolio** (`my_portfolio1.html` → React)

## Getting Started

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

## Project Structure

```
touristtravel/
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # Root component with page switcher
    ├── App.module.css
    ├── index.css         # Global reset styles
    ├── pages/
    │   ├── TouristPage.jsx      # Assembles tourist website
    │   ├── PortfolioPage.jsx    # Assembles portfolio website
    │   └── PortfolioPage.module.css
    └── components/
        ├── Header.jsx           # Sticky nav with hamburger toggle
        ├── Header.module.css
        ├── Hero.jsx             # Hero section with background image
        ├── Hero.module.css
        ├── Packages.jsx         # Tour packages cards
        ├── Packages.module.css
        ├── Services.jsx         # Service boxes
        ├── Services.module.css
        ├── Gallery.jsx          # Image gallery
        ├── Gallery.module.css
        ├── Contact.jsx          # Controlled contact form
        ├── Contact.module.css
        ├── Footer.jsx
        ├── Footer.module.css
        ├── PortfolioNav.jsx
        ├── PortfolioNav.module.css
        ├── PortfolioHero.jsx
        ├── PortfolioHero.module.css
        ├── Skills.jsx
        ├── Skills.module.css
        ├── Projects.jsx
        ├── Projects.module.css
        ├── SkillTable.jsx
        ├── SkillTable.module.css
        ├── PortfolioContact.jsx
        ├── PortfolioContact.module.css
        ├── PortfolioFooter.jsx
        └── PortfolioFooter.module.css
```

## Key Changes from HTML to React

- **No external JS scripts** — All JavaScript (hamburger toggle, form state) is now inside React components using `useState`
- **CSS Modules** — Each component has its own `.module.css` file, preventing style conflicts
- **Controlled forms** — The contact form uses React controlled inputs (`useState`)
- **Component-based** — Each section is its own reusable component
- **Data as arrays** — Packages, gallery images, services, skills etc. are defined as JS arrays and mapped to JSX
