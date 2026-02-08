# 💖 Valentine's Day Proposal Website

A romantic, interactive Valentine's Day proposal website featuring a beautiful photo carousel, animated elements, and playful interactions.

## ✨ Features

- **Full-Screen Photo Carousel**: Auto-playing carousel with 6 romantic images from Unsplash
- **Floating Hearts**: Animated heart particles floating upward
- **Interactive Buttons**: 
  - "Yes" button with sparkle effects and glow
  - "No" button with progressive text changes and wiggle animation
- **Confetti Celebration**: Full-screen confetti burst on "Yes" click
- **Success Page**: Celebratory page with balloons and kiss animation
- **Background Music**: Toggleable romantic BGM player
- **Fully Responsive**: Mobile-first design with smooth transitions
- **Accessibility**: Keyboard navigation and ARIA labels

## 🚀 Getting Started

1. Clone or download this repository
2. Open `index.html` in a web browser
3. No build process required - works directly!

## 📁 File Structure

```
valentine-proposal/
├── index.html      # Main HTML file
├── styles.css      # All CSS styling and animations
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## 🎨 Customization

### Changing Photos

Replace the Unsplash image URLs in `index.html` with your own photos:

```html
<img src="YOUR_IMAGE_URL" alt="Description" loading="lazy">
```

### Updating Text

- Main heading: Edit the `h1` with class `main-heading`
- Intro text: Edit the paragraph with class `intro-text`
- Success message: Edit the paragraph with class `success-message`

### Modifying Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --pink: #ff6b9d;
    --pink-light: #ffb3d1;
    --red: #ff1744;
    /* ... */
}
```

### Background Music

Replace the audio source in `index.html`:

```html
<source src="YOUR_AUDIO_URL" type="audio/mpeg">
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Performance

- Lazy loading for images
- Optimized animations
- Lightweight dependencies (Swiper.js, canvas-confetti)
- Total bundle size: ~150KB

## 💝 License

Free to use for personal projects. Feel free to customize and make it your own!

## 🙏 Credits

- Images: Unsplash
- Fonts: Google Fonts (Great Vibes, Dancing Script)
- Libraries: Swiper.js, canvas-confetti

---

Made with 💖 for someone special

