# Atelier Architecture Studio - Landing Page

A premium, single-page HTML landing page for architecture studios with integrated WhatsApp lead capture. Built with pure HTML, CSS, and vanilla JavaScript—no frameworks, no build process.

## 🎯 Purpose

This is a **demo/lead page** designed to be sent to architects over WhatsApp to showcase what a premium website could look like for their firm. Every call-to-action routes directly into WhatsApp for instant lead capture.

## ✨ Features

- **Classic Premium Design**: Serif + sans typography pairing, brass/gold accents, stone color palette
- **WhatsApp Lead Capture**: All CTAs open WhatsApp with pre-filled messages
- **Scroll Animations**: Fade-in reveals and animated stat counters
- **Fully Responsive**: Mobile-first with hamburger menu, touch-friendly targets (≥44px)
- **Fast Loading**: No frameworks, optimized images, minimal dependencies
- **Easy Customization**: Single CONFIG block for quick client adaptation

## 🚀 Quick Start

1. **Open the page**: Simply open `index.html` in any modern browser
2. **Or host it**: Upload to Vercel, Netlify, or any static host
3. **Share via WhatsApp**: Send the hosted link to your prospect

## ⚙️ Customization (30 seconds)

Open `script.js` and edit the CONFIG block at the top:

```javascript
const CONFIG = {
    WHATSAPP_NUMBER: '919876543210',     // Replace with client's number
    STUDIO_NAME: 'Atelier Architecture Studio',  // Replace with client's name
    PRIMARY_ACCENT_COLOR: '#B08D57',     // Change accent color if needed
    DEFAULT_MESSAGE: 'Hi! I would like to discuss...',  // Customize default message
};
```

### WhatsApp Number Format
- **Format**: Country code + number (no spaces, no + symbol)
- **Example India**: `919876543210` for +91 98765 43210
- **Example US**: `12025551234` for +1 202-555-1234

## 📱 WhatsApp Integration Points

Every CTA button opens WhatsApp with a contextual pre-filled message:

1. **Nav CTA** ("Book a Consultation"): Consultation request
2. **Hero CTA** ("Get in Touch"): General inquiry
3. **Lead Form**: Structured inquiry with form data (name, phone, project type, message)
4. **Portfolio Cards** ("View Project"): Project-specific inquiry with title and location

## 📂 File Structure

```
├── index.html       # Main HTML structure
├── style.css        # Complete styling (design system + responsive)
├── script.js        # All interactions + WhatsApp integration
└── README.md        # This file
```

## 🎨 Design System

### Color Palette
- Stone: `#F5F3EF` (background)
- Charcoal: `#141414` (text)
- Brass/Gold: `#B08D57` (accent)
- Grey: `#6B6963` (secondary text)

### Typography
- **Serif**: Playfair Display (headings, numbers, quotes)
- **Sans**: Inter (body text, UI elements)

### Spacing Scale
Uses CSS custom properties: `--space-xs` through `--space-4xl`

## 📋 Sections

1. **Navigation**: Sticky header with pill CTA button
2. **Hero**: Split layout with large photo, headline, and trust badges
3. **Stats**: Animated counters with parallax background
4. **About**: Studio philosophy with pull quote
5. **Services**: 4 service cards with icons
6. **Portfolio**: Asymmetric grid with 6 projects
7. **Process**: 6 numbered steps with connecting line
8. **Testimonials**: Client review with rating and logo strip
9. **Lead Capture**: Form that constructs WhatsApp message
10. **Footer**: Detailed footer with links and social icons

## 🔧 Technical Details

- **Pure HTML5 + CSS3 + Vanilla JS**: No frameworks, no dependencies
- **Google Fonts**: Playfair Display + Inter (loaded via CDN)
- **Images**: Unsplash placeholders (replace with client photos)
- **Animations**: IntersectionObserver for scroll reveals
- **Mobile Menu**: Hamburger with smooth transitions
- **Accessibility**: Keyboard navigation, ARIA labels, focus management

## 📱 Mobile Optimization

- Hamburger menu below 768px
- Single-column stacking for all grids
- Touch-friendly tap targets (minimum 44px)
- Optimized font sizes for mobile readability
- Fast load time for WhatsApp mobile opens

## 🎯 Lead Flow

1. Prospect opens link from WhatsApp
2. Views premium landing page on mobile/desktop
3. Clicks any CTA button
4. WhatsApp opens with pre-filled message
5. They send the message → instant lead capture

**No backend needed. No email setup. No forms breaking. Just WhatsApp.**

## 🔄 Reusing for Other Clients

This template is designed for easy rebranding:

1. Update `CONFIG` in `script.js` (30 seconds)
2. Replace logo text in `index.html` (`<a class="nav__logo">`)
3. Swap placeholder images with client photos
4. Adjust accent color in CSS if needed (`:root` variables)
5. Update footer contact info

## 🌐 Hosting Recommendations

### Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel` in the project folder
3. Get instant deployment URL

### Netlify
1. Drag and drop folder to Netlify dashboard
2. Get deployment URL

### GitHub Pages
1. Push to GitHub repo
2. Enable Pages in Settings
3. Select main branch

## 📸 Images

All images are from Unsplash (free to use). To replace:

1. **Hero**: Line 44 - Large architectural exterior
2. **Stats Background**: style.css line 223 - Wide architectural shot
3. **About**: Line 163 - Studio interior or portrait
4. **Portfolio**: Lines 183-242 - 6 project photos
5. **Testimonial**: Line 319 - Client photo (or use https://i.pravatar.cc)

## 🎨 Color Variations

To change from brass/gold to forest green:

```css
/* In style.css :root */
--color-brass: #2F3B2C;  /* Replace #B08D57 */
```

## 💡 Tips for Demo Presentation

1. **Send on mobile**: Architects will likely view on phone first
2. **Emphasize speed**: Loads instantly, no waiting
3. **Show WhatsApp flow**: Click button → instantly connects
4. **Highlight ease**: No forms to fill, no emails to wait for
5. **Mention customization**: "This would have your projects, your colors"

## 📄 License

This is a commercial template built by **Quanta** for lead generation purposes. Modify and reuse for your clients.

---

**Built by Quanta** - Premium Web Solutions  
For support or customization requests, contact via WhatsApp using the button on the page.
