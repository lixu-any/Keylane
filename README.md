# Keylane Logistics Website

A modern, responsive static website for Keylane Logistics - a freight forwarding company specializing in China-Latin America trade routes.

## 🌐 Live Preview

Open `index.html` in any modern browser.

## 📁 Project Structure

```
keylane/
├── index.html              # Homepage
├── pages/                  # Sub-pages
│   ├── services.html       # Services page
│   ├── about.html          # About Us page
│   ├── cases.html          # Case Studies listing
│   ├── case-detail.html    # Case Study detail (dynamic)
│   ├── news.html           # News/Insights listing
│   ├── news-detail.html    # News article detail (dynamic)
│   └── contact.html        # Contact page with form
├── css/                    # Modular stylesheets
│   ├── variables.css       # CSS variables & base styles
│   ├── fonts.css           # Local font definitions
│   ├── components.css      # Buttons, cards, etc.
│   ├── layout.css          # Header, footer, navigation
│   ├── hero.css            # Hero section styles
│   ├── sections.css        # Content section styles
│   ├── animations.css      # Keyframes & scroll animations
│   ├── responsive.css      # Media queries
│   ├── news-detail.css     # News detail page styles
│   └── case-detail.css     # Case detail page styles
├── js/                     # JavaScript modules
│   ├── main.js             # Core functionality
│   ├── news-detail.js      # News detail page logic
│   └── case-detail.js      # Case detail page logic
├── fonts/                  # Local web fonts
│   ├── dm-sans-latin.woff2
│   └── outfit-latin.woff2
├── images/                 # Image assets
│   ├── logo.png            # Company logo
│   ├── icon-*.svg          # Service icons (SVG)
│   ├── service-*.png       # Service images
│   ├── case-*.png          # Case study images
│   └── news-*.png          # News article images
└── docs/                   # Documentation
```

## ✨ Features

- **Responsive Design** - Mobile-first, works on all devices
- **No Dependencies** - Pure HTML, CSS, JavaScript (no frameworks)
- **Local Fonts** - No external CDN required, works offline
- **Modular CSS** - Organized into logical, maintainable files
- **Dynamic Detail Pages** - News and case studies loaded via URL params
- **Smooth Animations** - Scroll-triggered fade-in effects
- **Contact Form** - Ready for backend integration
- **SEO Friendly** - Semantic HTML with meta tags

## 🛠 Tech Stack

- HTML5
- CSS3 (Flexbox, Grid, CSS Variables)
- Vanilla JavaScript (ES6+)
- SVG Icons

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

## 🚀 Deployment

This is a static website. Simply upload all files to any web server or static hosting service:

- **GitHub Pages** - Push to repository, enable Pages
- **Netlify** - Drag & drop the folder
- **Vercel** - Import from Git
- **Traditional Hosting** - FTP upload to web root

## 📝 Customization

### Colors
Edit `css/variables.css` to change the color scheme:
```css
:root {
  --primary-red: #C41E3A;
  --primary-dark: #1A1A2E;
  /* ... */
}
```

### Content
- Update text directly in HTML files
- Replace images in the `images/` folder
- Modify news/case content in respective JS files

### Contact Form
The contact form in `pages/contact.html` needs backend integration. Options:
- Formspree
- Netlify Forms
- Custom backend API

## 📄 License

© 2024 Keylane Logistics. All rights reserved.
