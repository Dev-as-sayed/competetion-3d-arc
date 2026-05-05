"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ChevronDown, Scroll, Crown } from "lucide-react";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Three.js Setup
  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = null;
    scene.fog = new THREE.FogExp2(0x0b0b0b, 0.008);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000,
    );
    camera.position.set(0, 3, 14);
    camera.lookAt(0, 0, 0);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(
      canvasRef.current.clientWidth,
      canvasRef.current.clientHeight,
    );
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x2a2a2a, 1);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xd4af37, 1.2);
    mainLight.position.set(5, 10, 7);
    scene.add(mainLight);

    const fillLight = new THREE.PointLight(0x8c1c13, 0.6);
    fillLight.position.set(0, -3, 0);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xd4af37, 0.9);
    rimLight.position.set(0, 2, -6);
    scene.add(rimLight);

    const goldLight = new THREE.PointLight(0xd4af37, 0.8);
    goldLight.position.set(3, 2, 4);
    scene.add(goldLight);

    const redLight = new THREE.PointLight(0x8c1c13, 0.5);
    redLight.position.set(-3, 1, 4);
    scene.add(redLight);

    // Materials
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.85,
      roughness: 0.25,
      emissive: 0x8c1c13,
      emissiveIntensity: 0.1,
    });

    const redMaterial = new THREE.MeshStandardMaterial({
      color: 0x8c1c13,
      metalness: 0.3,
      roughness: 0.5,
      emissive: 0x4a0e0a,
      emissiveIntensity: 0.1,
    });

    const jadeMaterial = new THREE.MeshStandardMaterial({
      color: 0x2e8b57,
      metalness: 0.5,
      roughness: 0.25,
      emissive: 0x1a5c3a,
      emissiveIntensity: 0.12,
      transparent: true,
      opacity: 0.95,
    });

    // Create Pagoda
    const createPagoda = () => {
      const group = new THREE.Group();
      const levels = [0.8, 0.7, 0.6, 0.5, 0.4];
      const heights = [0, 0.6, 1.1, 1.55, 1.95];

      levels.forEach((width, i) => {
        const platformGeo = new THREE.BoxGeometry(
          width + 0.2,
          0.08,
          width + 0.2,
        );
        const platform = new THREE.Mesh(platformGeo, goldMaterial);
        platform.position.y = heights[i] - 0.04;
        group.add(platform);

        const bodyGeo = new THREE.BoxGeometry(width, 0.4, width);
        const body = new THREE.Mesh(bodyGeo, goldMaterial);
        body.position.y = heights[i] + 0.2;
        group.add(body);

        const roofGeo = new THREE.ConeGeometry(width * 0.7, 0.25, 16);
        const roof = new THREE.Mesh(roofGeo, redMaterial);
        roof.position.y = heights[i] + 0.42;
        group.add(roof);

        const tipGeo = new THREE.SphereGeometry(0.05, 8, 8);
        const tip = new THREE.Mesh(tipGeo, goldMaterial);
        tip.position.y = heights[i] + 0.55;
        group.add(tip);
      });

      const spireGeo = new THREE.CylinderGeometry(0.08, 0.12, 0.4, 8);
      const spire = new THREE.Mesh(spireGeo, goldMaterial);
      spire.position.y = 2.3;
      group.add(spire);

      const finalTipGeo = new THREE.SphereGeometry(0.07, 16, 16);
      const finalTip = new THREE.Mesh(finalTipGeo, goldMaterial);
      finalTip.position.y = 2.52;
      group.add(finalTip);

      return group;
    };

    // Create Imperial Seal
    const createImperialSeal = () => {
      const group = new THREE.Group();

      const baseGeo = new THREE.BoxGeometry(0.9, 0.7, 0.9);
      const base = new THREE.Mesh(baseGeo, jadeMaterial);
      group.add(base);

      const rimGeo = new THREE.BoxGeometry(0.95, 0.06, 0.95);
      const topRim = new THREE.Mesh(rimGeo, goldMaterial);
      topRim.position.y = 0.38;
      const bottomRim = new THREE.Mesh(rimGeo, goldMaterial);
      bottomRim.position.y = -0.38;
      group.add(topRim);
      group.add(bottomRim);

      const handleGeo = new THREE.SphereGeometry(0.2, 24, 24);
      const handle = new THREE.Mesh(handleGeo, goldMaterial);
      handle.position.y = 0.55;
      group.add(handle);

      const smallHandleGeo = new THREE.SphereGeometry(0.12, 16, 16);
      const smallHandle = new THREE.Mesh(smallHandleGeo, goldMaterial);
      smallHandle.position.y = 0.72;
      group.add(smallHandle);

      return group;
    };

    // Create Ring
    const createRing = (
      radius: number,
      width: number,
      color: number,
      yOffset: number,
      opacity = 0.6,
    ) => {
      const geometry = new THREE.TorusGeometry(radius, width, 64, 200);
      const material = new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.9,
        roughness: 0.2,
        emissive: color === 0xd4af37 ? 0x8c1c13 : 0x1a5c3a,
        emissiveIntensity: 0.12,
        transparent: true,
        opacity: opacity,
      });
      const ring = new THREE.Mesh(geometry, material);
      ring.position.y = yOffset;
      return ring;
    };

    // Create Particles
    const createParticles = () => {
      const particleCount = 800;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i++) {
        const radius = 4 + Math.random() * 4;
        const angle = Math.random() * Math.PI * 2;
        const height = (Math.random() - 0.5) * 8;

        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = height;
        positions[i * 3 + 2] = Math.sin(angle) * radius;

        const colorType = Math.random();
        if (colorType < 0.55) {
          colors[i * 3] = 0.85;
          colors[i * 3 + 1] = 0.71;
          colors[i * 3 + 2] = 0.25;
        } else if (colorType < 0.75) {
          colors[i * 3] = 0.55;
          colors[i * 3 + 1] = 0.11;
          colors[i * 3 + 2] = 0.07;
        } else {
          colors[i * 3] = 0.18;
          colors[i * 3 + 1] = 0.55;
          colors[i * 3 + 2] = 0.34;
        }
      }

      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3),
      );
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const particleMaterial = new THREE.PointsMaterial({
        size: 0.045,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
      });

      return new THREE.Points(geometry, particleMaterial);
    };

    // Add objects to scene
    const pagoda = createPagoda();
    pagoda.position.set(-3.5, -0.8, -1.5);
    pagoda.scale.set(0.7, 0.7, 0.7);
    scene.add(pagoda);

    const seal = createImperialSeal();
    seal.position.set(3, -0.3, 0.2);
    seal.scale.set(0.85, 0.85, 0.85);
    scene.add(seal);

    const outerRing = createRing(2.8, 0.045, 0xd4af37, 0, 0.55);
    const innerRing = createRing(2.0, 0.038, 0x8c1c13, 0.25, 0.5);
    const jadeRing = createRing(2.3, 0.035, 0x2e8b57, -0.35, 0.45);
    scene.add(outerRing);
    scene.add(innerRing);
    scene.add(jadeRing);

    const particles = createParticles();
    scene.add(particles);

    // Grid
    const gridHelper = new THREE.GridHelper(22, 24, 0xd4af37, 0x8c1c13);
    gridHelper.position.y = -2.2;
    if (gridHelper.material instanceof THREE.Material) {
      gridHelper.material.transparent = true;
      gridHelper.material.opacity = 0.1;
    }
    scene.add(gridHelper);

    // Animation
    let time = 0;
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      time += 0.016;

      outerRing.rotation.y += 0.004;
      outerRing.rotation.x = Math.sin(time * 0.25) * 0.08;
      innerRing.rotation.y -= 0.006;
      innerRing.rotation.x = Math.cos(time * 0.35) * 0.08;
      jadeRing.rotation.y += 0.003;
      jadeRing.rotation.z = Math.sin(time * 0.45) * 0.04;

      pagoda.rotation.y = Math.sin(time * 0.3) * 0.05;
      pagoda.position.y = -0.8 + Math.sin(time * 0.2) * 0.03;

      seal.position.y = -0.3 + Math.sin(time * 1.0) * 0.04;
      seal.rotation.y = Math.sin(time * 0.6) * 0.15;

      particles.rotation.y += 0.0015;
      particles.rotation.x = Math.sin(time * 0.15) * 0.08;

      goldLight.position.x = 3 + Math.sin(time * 0.7) * 1.2;
      goldLight.position.z = 4 + Math.cos(time * 0.5) * 1.2;
      redLight.intensity = 0.45 + Math.sin(time * 1.3) * 0.12;

      camera.position.x = Math.sin(time * 0.08) * 0.25;
      camera.position.y = 3 + Math.sin(time * 0.12) * 0.05;
      camera.lookAt(0, 0.5, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!canvasRef.current) return;
      const width = canvasRef.current.clientWidth;
      const height = canvasRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      scene.clear();
    };
  }, []);

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink-black">
      {/* Three.js Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 0 }}
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-black/60 via-transparent to-ink-black/80 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--ink-black)_100%)] pointer-events-none" />

      {/* Animated Background Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-royal-gold/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-imperial-red/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-jade-green/3 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div
        ref={heroRef}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-up tracking-tight">
          <span className="bg-gradient-to-r from-imperial-red via-royal-gold to-imperial-red bg-clip-text text-transparent">
            王朝
          </span>
          <span className="text-royal-gold/40 mx-3">•</span>
          <span className="bg-gradient-to-r from-royal-gold via-porcelain-white to-royal-gold bg-clip-text text-transparent">
            Rise & Reign
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-royal-gold mb-4 animate-fade-up-delay-1 font-light tracking-wide">
          The Dynasties That Shaped Our World
        </p>

        {/* Description */}
        <p className="text-base md:text-lg text-porcelain-white-dark max-w-2xl mx-auto mb-12 animate-fade-up-delay-2 leading-relaxed">
          Journey through millennia of imperial power, from ancient bloodlines
          to legendary empires. Discover the families who defined civilizations
          and left eternal legacies.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center animate-fade-up-delay-3">
          <button className="group relative px-8 py-4 rounded-lg bg-gradient-to-r from-imperial-red to-royal-gold text-porcelain-white font-semibold transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-105">
            <span className="absolute inset-0 bg-porcelain-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <Scroll
              size={20}
              className="relative z-10 group-hover:rotate-12 transition-transform"
            />
            <span className="relative z-10">Explore Dynasties</span>
          </button>
          <button className="px-8 py-4 rounded-lg border-2 border-royal-gold text-royal-gold font-semibold hover:bg-royal-gold/10 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 hover:scale-105">
            Watch Trailer
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer group"
        aria-label="Scroll to content"
      >
        <ChevronDown className="w-8 h-8 text-royal-gold group-hover:text-royal-gold-light transition-colors" />
      </button>

      {/* Decorative corner elements */}
      <div className="absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-royal-gold/30 pointer-events-none" />
      <div className="absolute top-8 right-8 w-20 h-20 border-r-2 border-t-2 border-royal-gold/30 pointer-events-none" />
      <div className="absolute bottom-8 left-8 w-20 h-20 border-l-2 border-b-2 border-royal-gold/30 pointer-events-none" />
      <div className="absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-royal-gold/30 pointer-events-none" />
    </section>
  );
}
