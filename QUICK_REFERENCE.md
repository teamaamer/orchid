# Quick Reference Card

## 🚀 Commands

```bash
npm install          # Install dependencies
npm start           # Start dev server (localhost:3000)
npm run build       # Build for production
npm test            # Run tests
```

## 🎨 Colors

```css
primary:    #04282B  /* Deep forest green */
secondary:  #2F5D3A  /* Medium green */
accent:     #D4A469  /* Golden ochre */
cream:      #F7F0Db  /* Cream */
background: #F3EEDD  /* Parchment */
text:       #1A1A1A  /* Rich black */
```

## 📏 Spacing Scale

```
xs:  8px   (0.5rem)
sm:  16px  (1rem)
md:  24px  (1.5rem)
lg:  32px  (2rem)
xl:  48px  (3rem)
2xl: 64px  (4rem)
3xl: 96px  (6rem)
```

## 🔤 Typography

```
Headings: font-serif (Playfair Display)
Body:     font-sans (Inter)

H1: text-6xl (3.75rem)
H2: text-5xl (3rem)
H3: text-3xl (1.875rem)
H4: text-xl (1.25rem)
Body: text-base (1rem)
```

## 📱 Breakpoints

```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
2xl: 1536px
```

## 🧩 Component Imports

```jsx
// UI Components
import Button from './components/ui/Button';
import Card from './components/ui/Card';
import SectionTitle from './components/ui/SectionTitle';
import Divider from './components/ui/Divider';
import CircularLogo from './components/ui/CircularLogo';
import BannerLogo from './components/ui/BannerLogo';

// Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Sections
import Hero from './components/sections/Hero';
import Mission from './components/sections/Mission';
import Vision from './components/sections/Vision';
import Philosophy from './components/sections/Philosophy';
import Agroforestry from './components/sections/Agroforestry';
import Community from './components/sections/Community';
import Contact from './components/sections/Contact';
```

## 🎯 Button Variants

```jsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="accent">Accent</Button>
```

## 📦 File Locations

```
Components:    src/components/
  - Layout:    src/components/layout/
  - Sections:  src/components/sections/
  - UI:        src/components/ui/

Styles:        src/index.css
Config:        tailwind.config.js
Entry:         src/index.js
Main App:      src/App.js
```

## 🎨 Common Tailwind Classes

```
Containers:    max-w-7xl mx-auto px-6
Sections:      py-24
Cards:         p-8 border border-accent/20
Buttons:       px-8 py-3
Text Center:   text-center
Flex Center:   flex items-center justify-center
Grid 3 Col:    grid grid-cols-1 md:grid-cols-3 gap-8
```

## 🔗 Navigation Links

```
#home       - Hero section
#mission    - Mission section
#vision     - Vision section
#community  - Community section
#contact    - Contact section
```

## 📝 Adding New Section

1. Create file: `src/components/sections/NewSection.jsx`
2. Import in `src/App.js`
3. Add to `<main>` in App.js
4. Add link to Navbar and Footer
5. Follow existing section patterns

## 🎭 Design Principles

- Use lots of whitespace
- Keep layouts centered
- Alternate section backgrounds
- Use decorative dividers
- Maintain symmetry
- Keep it elegant and calm
- No bright colors or heavy animations

## ⚠️ Important Notes

- CSS warnings about @tailwind are normal
- Smooth scrolling is enabled globally
- Mobile menu auto-closes on link click
- All sections are responsive by default
- Use existing components when possible
