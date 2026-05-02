# Yakob Tariku - Front-End Developer Portfolio

A modern, responsive portfolio website featuring glassmorphic design, Three.js 3D background, and Telegram bot integration.

## 🚀 Features

- **Glassmorphic UI Design** - Modern frosted glass effects with backdrop blur
- **3D Animated Background** - Interactive Three.js scene with rotating rings and starfield
- **Telegram Integration** - Contact form that sends messages directly to Telegram bot
- **Responsive Design** - Mobile-first approach with smooth animations
- **Performance Optimized** - Modular JavaScript architecture with lazy loading
- **Accessibility Focused** - Semantic HTML and ARIA compliance

## 📁 Project Structure

```
portfolio/
├── index.html              # Full portfolio with all features
├── hero-index.html         # Modular hero section version
├── styles.css              # Comprehensive CSS styles
├── hero-styles.css         # Tailwind-like styles for hero section
├── main.js                 # Core application logic
├── hero-section.js         # Modular Three.js hero section (IIFE)
├── telegram-integration.js # Telegram bot integration
├── threejs-scene.js        # 3D background scene
└── README.md              # Project documentation
```

## 🎨 Modular Hero Section

The `hero-index.html` provides a focused, modular hero section with:

### Features
- **Interactive 3D Particle Background** - Subtle Three.js particle system that reacts to mouse movement
- **Dark Minimalist Theme** - Sophisticated design with Inter typography
- **GSAP Text Animations** - Smooth entrance animations for hero content
- **Safe Implementation** - Wrapped in IIFE to prevent variable collisions
- **Isolated Canvas** - Uses specific `#threejs-container` ID for layout safety

### Technical Details
- **Three.js Integration** - Custom shader-based particle system
- **Mouse Interaction** - Particles respond to cursor movement
- **Performance Optimized** - Efficient WebGL rendering with proper cleanup
- **Responsive Design** - Adapts to different screen sizes
- **DOM Ready Safety** - Uses `DOMContentLoaded` listeners

### Usage
```html
<!-- Include the required scripts -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script type="importmap">
  {
    "imports": {
      "three": "https://unpkg.com/three@0.128.0/build/three.module.js"
    }
  }
</script>
<script src="hero-section.js"></script>

<!-- Hero section HTML -->
<section class="hero-section">
  <div id="threejs-container" class="threejs-bg"></div>
  <div class="hero-content">
    <!-- Your content here -->
  </div>
</section>
```

## 🛠️ Technologies Used

### Frontend
- **HTML5** - Semantic markup and accessibility
- **CSS3** - Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript (ES6+)** - Modular architecture with classes and async/await
- **Three.js** - WebGL 3D graphics and animations

### Integrations
- **Telegram Bot API** - Real-time messaging integration
- **Web APIs** - Fetch API for HTTP requests
- **LocalStorage** - Client-side data persistence

### Development
- **Modular JavaScript** - ES6 modules for better organization
- **Import Maps** - Modern module resolution
- **Responsive Design** - Mobile-first CSS approach

## 🎨 Design Features

### Visual Design
- Dark theme with blue accent colors
- Glassmorphic cards with backdrop blur effects
- Gradient text and button animations
- Smooth hover transitions and micro-interactions

### 3D Elements
- Animated rotating rings
- Particle starfield background
- Mouse-responsive camera movement
- Dynamic lighting system

### Typography
- Inter font family for modern readability
- Gradient text effects on headings
- Consistent spacing and hierarchy

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Setup Instructions

### Prerequisites
- Modern web browser with ES6+ support
- Internet connection for Three.js CDN and Telegram API

### Installation
1. Clone or download the project files
2. Open `index.html` in a modern web browser
3. The website will load with all features active

### Telegram Bot Setup (Optional)
To enable direct messaging to your Telegram account:

1. Message `@userinfobot` on Telegram to get your Chat ID
2. Open `telegram-integration.js`
3. Replace `YOUR_PERSONAL_CHAT_ID` with your actual Chat ID
4. The contact form will now send messages directly to your Telegram

## 🎨 Customization

### Hero Section Colors
Edit the `CONFIG.colors` object in `hero-section.js`:
```javascript
const CONFIG = {
  colors: {
    primary: 0xa855f7,    // Purple
    secondary: 0x3b82f6,  // Blue
    accent: 0x06b6d4      // Cyan
  }
};
```

### Particle Settings
Adjust particle behavior in the configuration:
```javascript
const CONFIG = {
  particleCount: 800,      // Number of particles
  mouseInfluence: 0.0002,  // Mouse interaction strength
  animationSpeed: 0.002    // Animation speed
};
```

### Typography
The hero section uses Inter font. To change fonts, update the CSS:
```css
body {
  font-family: 'Your Font', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### Colors
The design uses a blue and purple gradient theme. To customize colors, update the CSS custom properties:

```css
:root {
  --primary-color: #3b82f6;
  --secondary-color: #a855f7;
  --accent-color: #06b6d4;
}
```

- **Page Load**: < 2 seconds (typical)
- **JavaScript Bundle**: Modular loading (~50KB total)
- **3D Rendering**: 60 FPS smooth animation
- **Mobile Optimized**: Touch-friendly interactions

## 🏗️ Architecture

### Modular JavaScript Classes

#### `PortfolioApp`
- Main application controller
- Handles UI interactions and routing
- Performance monitoring

#### `TelegramIntegration`
- Contact form handling
- Telegram API communication
- Message formatting and validation

#### `ThreeJsScene`
- 3D scene initialization
- Animation loops and rendering
- Mouse interaction handling

#### `Utils`
- Utility functions (debounce, throttle, etc.)
- Performance helpers
- DOM manipulation utilities

## 🎯 Browser Support

- **Chrome**: 80+
- **Firefox**: 75+
- **Safari**: 13+
- **Edge**: 80+

## 📈 Development Notes

### Code Organization
- Each JavaScript module has a single responsibility
- CSS follows BEM-like naming conventions
- HTML uses semantic elements for accessibility

### Performance Optimizations
- Three.js scene uses efficient geometries
- CSS animations use GPU acceleration
- JavaScript uses modern async patterns

### Future Enhancements
- Service Worker for offline functionality
- Progressive Web App (PWA) features
- Additional 3D interactive elements
- Dark/light theme toggle

## 📞 Contact

**Yakob Tariku**
- Email: tarikuyakob02@gmail.com
- GitHub: [github.com/yakobta](https://github.com/yakobta)
- Telegram: [@Yakobtar_bot](https://t.me/Yakobtar_bot)

## 📄 License

This project is open source and available under the MIT License.

---

*Built with ❤️ using modern web technologies*