# Honi's Orchard - Design Guide

## Visual Identity

This website embodies a **premium heritage orchard brand** with classic luxury aesthetics that blend vintage charm with modern sophistication.

---

## Color Palette

### Primary Colors

```
Deep Forest Green    #0F2F1F    ███████
Medium Green         #2F5D3A    ███████
Vintage Gold         #C2A878    ███████
Cream Parchment      #F3EEDD    ███████
Rich Black           #1A1A1A    ███████
```

### Usage Guidelines

- **Primary Green (#0F2F1F)**: Main brand color, headings, footer background
- **Secondary Green (#2F5D3A)**: Hover states, accents, supporting elements
- **Accent Gold (#C2A878)**: Borders, dividers, decorative elements, highlights
- **Background Cream (#F3EEDD)**: Main background, alternating sections
- **Text (#1A1A1A)**: Body text, readable content

### Color Psychology

- **Green**: Growth, nature, sustainability, heritage
- **Gold**: Premium quality, tradition, excellence
- **Cream**: Warmth, elegance, timelessness

---

## Typography

### Font Families

**Playfair Display** (Serif)
- Used for: All headings (H1-H6), quotes, featured text
- Weights: 400, 500, 600, 700
- Character: Classic, elegant, refined, literary

**Inter** (Sans-serif)
- Used for: Body text, navigation, buttons, UI elements
- Weights: 300, 400, 500, 600
- Character: Modern, clean, highly readable

### Type Scale

```
H1: 3.5-4rem (56-64px)    - Hero titles
H2: 2.5-3rem (40-48px)    - Section titles
H3: 1.5-2rem (24-32px)    - Subsection titles
H4: 1.25rem (20px)        - Card titles
Body: 1rem (16px)         - Standard text
Small: 0.875rem (14px)    - Captions, labels
```

### Typography Rules

- Line height: 1.6-1.8 for body text
- Letter spacing: Wider for uppercase navigation (0.1em)
- Text alignment: Centered for headings, left for body (with exceptions)
- Hierarchy: Clear distinction between heading levels

---

## Layout Principles

### Grid System

- **Max Width**: 1280px (7xl container)
- **Padding**: 1.5rem (24px) on mobile, 3rem (48px) on desktop
- **Columns**: 1 (mobile), 2-3 (tablet/desktop)
- **Gap**: 2rem (32px) standard

### Spacing Scale

```
xs:  0.5rem (8px)
sm:  1rem (16px)
md:  1.5rem (24px)
lg:  2rem (32px)
xl:  3rem (48px)
2xl: 4rem (64px)
3xl: 6rem (96px)
```

### Section Rhythm

- Section padding: 6rem (96px) vertical
- Alternating backgrounds: cream → white → green → cream
- Consistent max-width containers
- Generous whitespace between elements

---

## Component Styles

### Buttons

**Primary Button**
- Background: Deep forest green
- Text: Cream
- Border: 2px solid green
- Hover: Medium green background
- Padding: 0.75rem 2rem
- Text: Uppercase, letter-spacing

**Secondary Button**
- Background: Transparent
- Text: Deep forest green
- Border: 2px solid green
- Hover: Green background, cream text
- Same padding and text style

**Accent Button**
- Background: Vintage gold
- Text: Deep forest green
- Border: 2px solid gold
- Hover: Green background, cream text

### Cards

- Background: White
- Border: 1px solid gold/20% opacity
- Padding: 2rem
- Text alignment: Center
- Hover: Subtle shadow, border opacity increase
- Icon size: 4rem (64px)
- Title: Serif, 1.25rem
- Description: Sans-serif, 0.875rem

### Dividers

- Horizontal line with gradient (transparent → gold → transparent)
- Centered decorative element (✦)
- Used between major content blocks
- Adds visual rhythm and breathing room

---

## Decorative Elements

### Logo Badge

- Circular design
- 2-4px border in primary green
- Centered letter "H" in serif font
- Optional "Est. 2024" subtitle
- Sizes: 48px (nav), 192px (hero)

### Ornaments

- Diamond symbol (✦) in vintage gold
- Horizontal divider lines with gradients
- Subtle borders on cards and sections
- Decorative corner elements (optional)

### Borders

- Thin (1px) for cards and subtle divisions
- Medium (2px) for buttons and emphasis
- Color: Accent gold with varying opacity
- Style: Solid, clean lines

---

## Imagery Guidelines

### Photography Style

- Natural, warm lighting
- Earthy tones that complement color palette
- Focus on: orchards, trees, agriculture, community
- Avoid: Overly saturated colors, harsh shadows

### Image Treatment

- Subtle overlays if text is placed on images
- Maintain aspect ratios
- Use as backgrounds sparingly
- Prefer illustrations or icons for UI elements

### Icons

- Line style (not filled)
- 1.5px stroke width
- Minimal, geometric
- Accent gold color
- Size: 48-64px for section icons

---

## Interaction Design

### Hover States

- Smooth transitions (300ms ease)
- Color shifts (not dramatic)
- Subtle scale or shadow changes
- Maintain elegance and restraint

### Animations

- Minimal and purposeful
- Smooth scroll behavior
- Fade-ins for content (optional)
- No flashy or distracting effects

### Navigation

- Fixed navbar with scroll effect
- Smooth scrolling to sections
- Active state indicators
- Mobile hamburger menu

---

## Responsive Design

### Breakpoints

```
Mobile:     < 768px
Tablet:     768px - 1024px
Desktop:    > 1024px
```

### Mobile Adaptations

- Single column layouts
- Larger touch targets (min 44px)
- Simplified navigation (hamburger menu)
- Reduced font sizes (but still readable)
- Maintained spacing proportions

### Desktop Enhancements

- Multi-column grids
- Larger hero elements
- More generous spacing
- Enhanced hover effects

---

## Accessibility

### Color Contrast

- Text on background: Minimum 4.5:1 ratio
- Large text: Minimum 3:1 ratio
- Interactive elements: Clear visual indicators

### Typography

- Minimum 16px for body text
- Clear hierarchy
- Adequate line height (1.6+)
- Readable font choices

### Navigation

- Keyboard accessible
- Focus indicators
- Semantic HTML
- ARIA labels where needed

---

## Brand Voice

### Tone

- Elegant yet approachable
- Knowledgeable but not pretentious
- Warm and inviting
- Respectful of heritage and nature

### Language

- Poetic but clear
- Educational without being academic
- Emphasizes connection, community, ecology
- Avoids jargon and corporate speak

---

## Design Don'ts

❌ **Avoid:**
- Bright, neon colors
- Heavy drop shadows
- Cluttered layouts
- Generic stock photos
- Overly complex animations
- Trendy UI patterns that don't fit the brand
- Sans-serif for headings
- Centered body text (except quotes)

✅ **Do:**
- Embrace whitespace
- Use symmetry and balance
- Maintain consistent spacing
- Keep it elegant and timeless
- Let content breathe
- Trust the color palette
- Follow the grid system

---

## Future Enhancements

### Potential Additions

- Custom illustrations of agroforestry systems
- Seasonal photography gallery
- Interactive farm map
- Blog/news section
- Event calendar
- Product showcase
- Testimonials section

### Maintaining Consistency

When adding new features:
1. Follow the established color palette
2. Use existing component patterns
3. Maintain spacing and typography rules
4. Keep the heritage aesthetic
5. Test on mobile and desktop
6. Ensure accessibility standards

---

**This design system ensures Honi's Orchard maintains a cohesive, premium brand identity across all touchpoints.**
