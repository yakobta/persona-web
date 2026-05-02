/**
 * Three.js 3D Background Scene Module
 * Creates an animated 3D starfield with rotating rings
 */

import * as THREE from 'three';

class ThreeJsScene {
  constructor() {
    this.container = document.getElementById('canvas-container');
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.mainRing = null;
    this.secondRing = null;
    this.stars = null;
    this.time = 0;
    this.mouseX = 0;
    this.mouseY = 0;

    this.init();
    this.createScene();
    this.createLights();
    this.createGeometry();
    this.setupEventListeners();
    this.animate();
  }

  init() {
    // Scene setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x050811);

    // Camera setup
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.camera.position.set(0, 1, 8);
    this.camera.lookAt(0, 0, 0);

    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);
  }

  createLights() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x1a1a3a);
    this.scene.add(ambientLight);

    // Main directional light
    const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
    mainLight.position.set(2, 3, 4);
    this.scene.add(mainLight);

    // Back light
    const backLight = new THREE.PointLight(0x3b82f6, 0.4);
    backLight.position.set(-1, 1, -3);
    this.scene.add(backLight);
  }

  createGeometry() {
    // Central ring
    const ringGeo = new THREE.TorusGeometry(1.6, 0.05, 64, 200);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.25
    });
    this.mainRing = new THREE.Mesh(ringGeo, ringMat);
    this.mainRing.rotation.x = Math.PI / 2;
    this.scene.add(this.mainRing);

    // Second ring
    const ringGeo2 = new THREE.TorusGeometry(2.1, 0.04, 64, 200);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x7ab3ff,
      emissive: 0x2563eb,
      emissiveIntensity: 0.2
    });
    this.secondRing = new THREE.Mesh(ringGeo2, ringMat2);
    this.secondRing.rotation.z = 0.8;
    this.secondRing.rotation.x = 0.7;
    this.scene.add(this.secondRing);

    // Stars
    this.createStars();
  }

  createStars() {
    const starCount = 1200;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 120;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 50 - 20;
    }

    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x88aaff,
      size: 0.06,
      transparent: true,
      opacity: 0.5
    });

    this.stars = new THREE.Points(starGeo, starMat);
    this.scene.add(this.stars);
  }

  setupEventListeners() {
    // Mouse movement
    document.addEventListener('mousemove', (e) => {
      this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    });

    // Window resize
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    this.time += 0.008;

    // Animate rings
    this.mainRing.rotation.z = this.time * 0.2;
    this.mainRing.rotation.y = this.time * 0.15;
    this.secondRing.rotation.x = 0.7 + Math.sin(this.time * 0.3) * 0.1;
    this.secondRing.rotation.y = this.time * 0.12;

    // Animate stars
    this.stars.rotation.y = this.time * 0.02;

    // Camera movement based on mouse
    this.camera.position.x += ((this.mouseX * 0.15) - this.camera.position.x) * 0.05;
    this.camera.position.y += ((0.8 + this.mouseY * 0.1) - this.camera.position.y) * 0.05;
    this.camera.lookAt(0, 0.5, 0);

    this.renderer.render(this.scene, this.camera);
  }
}

// Initialize Three.js scene when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ThreeJsScene();
});