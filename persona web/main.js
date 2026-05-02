/**
 * Main Application Module
 * Handles general UI interactions and utilities
 */

class PortfolioApp {
  constructor() {
    this.init();
  }

  init() {
    this.setupSmoothScrolling();
    this.setupScrollHint();
    this.logInitialization();
  }

  setupSmoothScrolling() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = this.getAttribute('href');
        if (href === "#" || href === "") return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  setupScrollHint() {
    // Auto-hide scroll hint after first scroll
    let hasScrolled = false;
    const scrollHint = document.querySelector('.scroll-hint');

    if (scrollHint) {
      const hideScrollHint = () => {
        if (!hasScrolled) {
          hasScrolled = true;
          scrollHint.style.opacity = '0';
          setTimeout(() => {
            scrollHint.style.display = 'none';
          }, 300);
        }
      };

      window.addEventListener('scroll', hideScrollHint, { passive: true });
      window.addEventListener('wheel', hideScrollHint, { passive: true });
      window.addEventListener('touchmove', hideScrollHint, { passive: true });
    }
  }

  logInitialization() {
    console.log('🚀 Portfolio Application Initialized');
    console.log('📱 Responsive Design Active');
    console.log('🎨 Glassmorphic UI Loaded');
    console.log('🤖 Telegram Integration Ready');
    console.log('✨ Three.js Background Active');
    console.log('📧 Contact: @Yakobtar_bot');
  }
}

// Utility functions
class Utils {
  static debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  static throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  }

  static isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  static animateValue(element, start, end, duration) {
    if (start === end) return;
    const range = end - start;
    const minTimer = 50;
    const stepTime = Math.abs(Math.floor(duration / range));
    const timer = stepTime < minTimer ? minTimer : stepTime;

    const startTime = new Date().getTime();
    const endTime = startTime + duration;

    function run() {
      const now = new Date().getTime();
      const remaining = Math.max((endTime - now) / duration, 0);
      const value = Math.round(end - (remaining * range));
      element.innerHTML = value;
      if (value == end) {
        clearInterval(timer);
      }
    }

    const timer_id = setInterval(run, timer);
    run();
  }
}

// Performance monitoring
class PerformanceMonitor {
  constructor() {
    this.metrics = {};
    this.init();
  }

  init() {
    // Monitor page load performance
    window.addEventListener('load', () => {
      setTimeout(() => {
        this.measurePerformance();
      }, 0);
    });

    // Monitor scroll performance
    let scrollCount = 0;
    window.addEventListener('scroll', Utils.throttle(() => {
      scrollCount++;
      if (scrollCount % 10 === 0) {
        console.log(`📊 Scroll events: ${scrollCount}`);
      }
    }, 100));
  }

  measurePerformance() {
    const perfData = performance.getEntriesByType('navigation')[0];
    const loadTime = perfData.loadEventEnd - perfData.fetchStart;

    console.log(`⚡ Page Load Time: ${Math.round(loadTime)}ms`);

    if ('memory' in performance) {
      const memory = performance.memory;
      console.log(`💾 Memory Usage: ${Math.round(memory.usedJSHeapSize / 1048576)}MB`);
    }
  }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new PortfolioApp();
  new PerformanceMonitor();

  // Make utilities globally available
  window.PortfolioUtils = Utils;
});

// Export for potential use in other modules
export { PortfolioApp, Utils, PerformanceMonitor };