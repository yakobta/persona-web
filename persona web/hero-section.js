/**
 * Modular Hero Section with Three.js 3D Background
 * Wrapped in IIFE for safety and isolation
 */

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    particleCount: 800,
    mouseInfluence: 0.0002,
    animationSpeed: 0.002,
    colors: {
      primary: 0xa855f7,
      secondary: 0x3b82f6,
      accent: 0x06b6d4
    }
  };

  // State management
  let scene, camera, renderer, particles, mouse, container;
  let animationId = null;
  let isInitialized = false;

  /**
   * Initialize the Three.js scene
   */
  function initThreeJs() {
    if (isInitialized) return;

    // Get container
    container = document.getElementById('threejs-container');
    if (!container) {
      console.warn('Three.js container not found');
      return;
    }

    // Scene setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);

    // Camera setup
    camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Renderer setup
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Mouse tracking
    mouse = { x: 0, y: 0 };

    // Create particles
    createParticles();

    // Setup event listeners
    setupEventListeners();

    // Start animation
    animate();

    isInitialized = true;
  }

  /**
   * Create particle system
   */
  function createParticles() {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(CONFIG.particleCount * 3);
    const colors = new Float32Array(CONFIG.particleCount * 3);
    const sizes = new Float32Array(CONFIG.particleCount);

    // Generate particles
    for (let i = 0; i < CONFIG.particleCount; i++) {
      const i3 = i * 3;

      // Random positions in sphere
      const radius = Math.random() * 8 + 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Color gradient based on position
      const colorMix = Math.random();
      const color1 = new THREE.Color(CONFIG.colors.primary);
      const color2 = new THREE.Color(CONFIG.colors.secondary);
      const finalColor = color1.clone().lerp(color2, colorMix);

      colors[i3] = finalColor.r;
      colors[i3 + 1] = finalColor.g;
      colors[i3 + 2] = finalColor.b;

      // Random sizes
      sizes[i] = Math.random() * 2 + 0.5;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Material
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 }
      },
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        uniform float time;

        void main() {
          vColor = color;

          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);

          // Add subtle wave motion
          mvPosition.z += sin(time + position.x * 0.1) * 0.1;

          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;

        void main() {
          float r = distance(gl_PointCoord, vec2(0.5, 0.5));
          if (r > 0.5) discard;

          float alpha = 1.0 - smoothstep(0.0, 0.5, r);
          gl_FragColor = vec4(vColor, alpha * 0.8);
        }
      `,
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);
  }

  /**
   * Setup event listeners
   */
  function setupEventListeners() {
    // Mouse movement
    document.addEventListener('mousemove', (event) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    // Window resize
    window.addEventListener('resize', () => {
      if (!camera || !renderer) return;

      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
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

  /**
   * Animation loop
   */
  function animate() {
    animationId = requestAnimationFrame(animate);

    if (!particles || !renderer || !scene || !camera) return;

    const time = Date.now() * CONFIG.animationSpeed;

    // Update particle material
    particles.material.uniforms.time.value = time;

    // Mouse interaction
    particles.rotation.x += mouse.y * CONFIG.mouseInfluence;
    particles.rotation.y += mouse.x * CONFIG.mouseInfluence;

    // Subtle continuous rotation
    particles.rotation.x += 0.001;
    particles.rotation.y += 0.001;

    // Camera subtle movement
    camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.02;
    camera.position.y += (mouse.y * 0.5 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  /**
   * Initialize GSAP animations for text
   */
  function initGsapAnimations() {
    // Text animations are handled by CSS animations for better performance
    // GSAP can be used for more complex animations if needed

    // Example GSAP animation (commented out for CSS-based approach)
    /*
    gsap.from('.hero-title', {
      duration: 1,
      y: 50,
      opacity: 0,
      ease: 'power3.out',
      delay: 0.2
    });

    gsap.from('.hero-subtitle', {
      duration: 1,
      y: 50,
      opacity: 0,
      ease: 'power3.out',
      delay: 0.4
    });

    gsap.from('.hero-description', {
      duration: 1,
      y: 50,
      opacity: 0,
      ease: 'power3.out',
      delay: 0.6
    });

    gsap.from('.hero-buttons', {
      duration: 1,
      y: 50,
      opacity: 0,
      ease: 'power3.out',
      delay: 0.8
    });
    */
  }

  /**
   * Cleanup function
   */
  function cleanup() {
    if (animationId) {
      cancelAnimationFrame(animationId);
    }

    if (renderer && container) {
      container.removeChild(renderer.domElement);
      renderer.dispose();
    }

    isInitialized = false;
  }

  /**
   * Public API
   */
  window.HeroSection = {
    init: initThreeJs,
    cleanup: cleanup,
    isInitialized: () => isInitialized
  };

  // Auto-initialize when DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    initThreeJs();
    initGsapAnimations();
  });

  // Cleanup on page unload
  window.addEventListener('beforeunload', cleanup);

})();