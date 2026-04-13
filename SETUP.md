# Honi's Orchard - Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

---

## Project Overview

This is a premium heritage-style website for **Honi's Orchard**, featuring:

- ✨ Classic luxury design with vintage orchard branding
- 🎨 Deep forest green and cream parchment color palette
- 📱 Fully responsive layout
- ⚡ Modern React architecture with reusable components
- 🎯 Tailwind CSS for styling
- 🌿 Elegant serif typography (Playfair Display)
- 📐 Symmetrical, centered layouts with refined spacing

---

## Project Structure

```
windsurf-project-6/
├── public/
│   └── index.html              # HTML template with Google Fonts
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx      # Fixed navigation with scroll effect
│   │   │   └── Footer.jsx      # Footer with links and location
│   │   ├── sections/
│   │   │   ├── Hero.jsx        # Hero section with circular logo
│   │   │   ├── Mission.jsx     # Mission statement
│   │   │   ├── Vision.jsx      # Six vision pillars
│   │   │   ├── Philosophy.jsx  # Editorial-style philosophy section
│   │   │   ├── Agroforestry.jsx # Four agroforestry systems
│   │   │   ├── Community.jsx   # Tourism and community engagement
│   │   │   └── Contact.jsx     # Contact form
│   │   └── ui/
│   │       ├── Button.jsx      # Reusable button component
│   │       ├── Card.jsx        # Card component for content
│   │       ├── SectionTitle.jsx # Section heading component
│   │       └── Divider.jsx     # Decorative divider
│   ├── App.js                  # Main application component
│   ├── index.js                # React entry point
│   └── index.css               # Global styles and Tailwind
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Dependencies and scripts
└── README.md                   # Project documentation
```

---

## Design System

### Colors

```javascript
Primary:    #0F2F1F  // Deep forest green
Secondary:  #2F5D3A  // Medium green
Accent:     #C2A878  // Vintage gold
Background: #F3EEDD  // Cream/parchment
Text:       #1A1A1A  // Near black
```

### Typography

- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Component Variants

**Buttons:**
- `primary` - Solid green background
- `secondary` - Outlined with hover fill
- `accent` - Gold accent style

**Sections:**
- Alternating backgrounds (cream/white/green)
- Consistent padding and spacing
- Centered layouts with max-width containers

---

## Features

### Navigation
- Fixed navbar with scroll effect
- Smooth scrolling to sections
- Responsive mobile-friendly design

### Sections
1. **Hero** - Large circular logo badge with CTAs
2. **Mission** - Centered mission statement
3. **Vision** - Six pillars in card grid
4. **Philosophy** - Editorial magazine-style layout
5. **Agroforestry** - Four systems on dark background
6. **Community** - Tourism and engagement offerings
7. **Contact** - Contact form with location info

### Design Elements
- Decorative dividers with ornaments
- Subtle borders and shadows
- Hover effects on interactive elements
- Symmetrical, balanced layouts

---

## Customization

### Changing Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: '#0F2F1F',
  secondary: '#2F5D3A',
  accent: '#C2A878',
  background: '#F3EEDD',
  text: '#1A1A1A',
}
```

### Adding New Sections

1. Create component in `src/components/sections/`
2. Import and add to `src/App.js`
3. Follow existing section patterns for consistency

### Modifying Content

All content is in the respective component files. Simply edit the text, descriptions, or data arrays in each section component.

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Performance

- Optimized with React 18
- Tailwind CSS purges unused styles in production
- Google Fonts preconnect for faster loading
- Smooth scroll behavior with CSS

---

## Deployment

### Build

```bash
npm run build
```

### Deploy to Netlify, Vercel, or similar

The `build/` folder contains the static files ready for deployment.

---

## Support

For questions or issues, please refer to the main README.md or contact the development team.

---

**Built with care for Honi's Orchard** 🌳
