"use client";

import { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Crown,
  Sword,
  Users,
  Building2,
  Clock,
} from "lucide-react";

interface RulerStats {
  years?: string;
  battles?: string;
  reforms?: string;
}

interface Ruler {
  name: string;
  title: string;
  dynasty: string;
  reign: string;
  image?: string;
  quote: string;
  achievement1?: string;
  achievement2?: string;
  achievement3?: string;
  stats?: RulerStats;
}

interface RulerSpotlightProps {
  rulers: Ruler[];
}

export function RulerSpotlight({ rulers }: RulerSpotlightProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Three.js Background Setup
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(
      45,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000,
    );
    camera.position.set(0, 1, 5);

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

    // Create floating particles
    const particleCount = 200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;

      const colorType = Math.random();
      if (colorType < 0.7) {
        colors[i * 3] = 0.85;
        colors[i * 3 + 1] = 0.69;
        colors[i * 3 + 2] = 0.22;
      } else {
        colors[i * 3] = 0.55;
        colors[i * 3 + 1] = 0.11;
        colors[i * 3 + 2] = 0.07;
      }
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.03,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, particleMaterial);
    scene.add(particles);

    // Create floating crown
    const crownGroup = new THREE.Group();
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.95,
      roughness: 0.2,
      emissive: 0x8c1c13,
      emissiveIntensity: 0.15,
    });

    const baseGeo = new THREE.TorusGeometry(0.35, 0.05, 32, 64);
    const base = new THREE.Mesh(baseGeo, goldMaterial);
    base.rotation.x = Math.PI / 2;
    crownGroup.add(base);

    const pointGeo = new THREE.ConeGeometry(0.08, 0.25, 8);
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const point = new THREE.Mesh(pointGeo, goldMaterial);
      point.position.x = Math.cos(angle) * 0.38;
      point.position.z = Math.sin(angle) * 0.38;
      point.position.y = 0.15;
      crownGroup.add(point);
    }

    const gemGeo = new THREE.SphereGeometry(0.1, 16, 16);
    const gemMaterial = new THREE.MeshStandardMaterial({
      color: 0x8c1c13,
      emissive: 0xff0000,
      emissiveIntensity: 0.3,
      metalness: 0.8,
    });
    const gem = new THREE.Mesh(gemGeo, gemMaterial);
    gem.position.y = 0.22;
    crownGroup.add(gem);

    crownGroup.position.set(2, 1.5, -2);
    crownGroup.scale.set(0.6, 0.6, 0.6);
    scene.add(crownGroup);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x2a2a2a);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xd4af37, 0.8);
    mainLight.position.set(5, 10, 7);
    scene.add(mainLight);

    const fillLight = new THREE.PointLight(0x8c1c13, 0.5);
    fillLight.position.set(0, 1, 2);
    scene.add(fillLight);

    let time = 0;
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      time += 0.016;

      particles.rotation.y += 0.001;
      particles.rotation.x = Math.sin(time * 0.1) * 0.05;

      crownGroup.position.y = 1.5 + Math.sin(time * 1.5) * 0.05;
      crownGroup.rotation.y = time * 0.5;
      crownGroup.rotation.x = Math.sin(time * 0.8) * 0.1;

      fillLight.intensity = 0.5 + Math.sin(time * 2) * 0.15;

      renderer.render(scene, camera);
    };
    animate();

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
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  const animateCardTransition = (
    newIndex: number,
    direction: "next" | "prev",
  ) => {
    if (isAnimating || !contentRef.current || !imageRef.current) return;
    setIsAnimating(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setCurrentIndex(newIndex);
        setIsAnimating(false);
      },
    });

    tl.to(contentRef.current, {
      opacity: 0,
      x: direction === "next" ? -30 : 30,
      duration: 0.3,
      ease: "power2.in",
    })
      .to(
        imageRef.current,
        {
          opacity: 0,
          scale: 0.95,
          duration: 0.3,
          ease: "power2.in",
        },
        0,
      )
      .call(() => {
        setCurrentIndex(newIndex);
      })
      .to(contentRef.current, {
        opacity: 1,
        x: 0,
        duration: 0.4,
        ease: "power2.out",
      })
      .to(
        imageRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: "power2.out",
        },
        "-=0.2",
      );

    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: 1.02,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
      });
    }
  };

  const nextRuler = () => {
    if (isAnimating) return;
    const newIndex = (currentIndex + 1) % rulers.length;
    animateCardTransition(newIndex, "next");
  };

  const prevRuler = () => {
    if (isAnimating) return;
    const newIndex = (currentIndex - 1 + rulers.length) % rulers.length;
    animateCardTransition(newIndex, "prev");
  };

  const currentRuler = rulers[currentIndex];

  const achievementIcons = [
    <Crown key="crown" className="h-3.5 w-3.5 text-royal-gold" />,
    <Sword key="sword" className="h-3.5 w-3.5 text-royal-gold" />,
    <Users key="users" className="h-3.5 w-3.5 text-royal-gold" />,
  ];

  return (
    <section ref={sectionRef} className="relative w-full py-20 overflow-hidden">
      {/* Three.js Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-50"
        style={{ zIndex: 0 }}
      />

      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-black via-ink-black-light/80 to-ink-black" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-imperial-red via-royal-gold to-royal-gold bg-clip-text text-transparent">
              Legendary Rulers
            </h2>
          </div>
          <p className="text-porcelain-white-dark max-w-2xl mx-auto text-lg">
            Discover the emperors, kings, and queens who shaped history
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-imperial-red via-royal-gold to-imperial-red mx-auto mt-6 rounded-full" />
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center gap-2 mb-8">
          {rulers.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                if (!isAnimating && idx !== currentIndex) {
                  const dir = idx > currentIndex ? "next" : "prev";
                  animateCardTransition(idx, dir);
                }
              }}
              className={`transition-all duration-500 rounded-full ${
                idx === currentIndex
                  ? "w-12 h-2 bg-gradient-to-r from-imperial-red to-royal-gold"
                  : "w-2 h-2 bg-royal-gold/30 hover:bg-royal-gold/50"
              }`}
            />
          ))}
        </div>

        {/* Ruler Card */}
        <div
          ref={cardRef}
          className="relative bg-ink-black-light/80 backdrop-blur-sm rounded-2xl border border-royal-gold/20 overflow-hidden shadow-[0_0_40px_rgba(212,175,55,0.1)] transition-all duration-500"
        >
          <div className="flex flex-col lg:flex-row">
            {/* Image Section */}
            <div className="lg:w-2/5 relative overflow-hidden min-h-[350px] lg:min-h-[500px]">
              <div
                ref={imageRef}
                className="absolute inset-0 transition-all duration-500"
              >
                {currentRuler.image ? (
                  <img
                    src={currentRuler.image}
                    alt={currentRuler.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-imperial-red/30 to-royal-gold/30 flex items-center justify-center">
                    <Crown className="h-24 w-24 text-royal-gold/50" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink-black via-transparent to-transparent lg:bg-gradient-to-r lg:from-ink-black lg:via-transparent" />
              </div>

              {/* Reign Badge */}
              <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 px-4 py-2 rounded-xl bg-ink-black/80 backdrop-blur-sm border border-royal-gold/30">
                <Clock className="w-4 h-4 text-royal-gold" />
                <span className="text-sm text-porcelain-white">
                  Reign: {currentRuler.reign}
                </span>
              </div>
            </div>

            {/* Content Section */}
            <div ref={contentRef} className="lg:w-3/5 p-8 lg:p-10">
              {/* Dynasty Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-royal-gold/10 border border-royal-gold/30 mb-6">
                <Building2 className="w-4 h-4 text-royal-gold" />
                <span className="text-royal-gold text-sm font-semibold tracking-wide">
                  {currentRuler.dynasty}
                </span>
              </div>

              {/* Name and Title */}
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-porcelain-white mb-2 leading-tight">
                {currentRuler.name}
              </h3>
              <p className="text-royal-gold text-lg mb-6 font-light tracking-wide">
                {currentRuler.title}
              </p>

              {/* Quote Section */}
              <div className="relative mb-8 p-4 rounded-xl bg-royal-gold/5 border border-royal-gold/10">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-royal-gold/30" />
                <p className="text-porcelain-white-dark italic leading-relaxed pl-4">
                  &ldquo;{currentRuler.quote}&rdquo;
                </p>
              </div>

              {/* Achievements */}
              <div className="space-y-4 mb-8">
                {[
                  currentRuler.achievement1,
                  currentRuler.achievement2,
                  currentRuler.achievement3,
                ].map(
                  (achievement, idx) =>
                    achievement && (
                      <div
                        key={idx}
                        className="flex items-start gap-3 group hover:translate-x-1 transition-transform duration-300"
                      >
                        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-royal-gold/20 flex items-center justify-center mt-0.5 group-hover:bg-royal-gold/30 transition-colors">
                          {achievementIcons[idx % achievementIcons.length]}
                        </div>
                        <p className="text-porcelain-white text-sm leading-relaxed">
                          {achievement}
                        </p>
                      </div>
                    ),
                )}
              </div>

              {/* Stats Row */}
              {currentRuler.stats && (
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-royal-gold/20">
                  <div className="text-center p-3 rounded-xl bg-royal-gold/5">
                    <div className="text-royal-gold font-bold text-xl">
                      {currentRuler.stats.years || "N/A"}
                    </div>
                    <div className="text-porcelain-white-dark text-xs mt-1">
                      Years Ruled
                    </div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-royal-gold/5">
                    <div className="text-royal-gold font-bold text-xl">
                      {currentRuler.stats.battles || "N/A"}
                    </div>
                    <div className="text-porcelain-white-dark text-xs mt-1">
                      Major Battles
                    </div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-royal-gold/5">
                    <div className="text-royal-gold font-bold text-xl">
                      {currentRuler.stats.reforms || "N/A"}
                    </div>
                    <div className="text-porcelain-white-dark text-xs mt-1">
                      Major Reforms
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center gap-6 mt-10">
          <button
            onClick={prevRuler}
            disabled={isAnimating}
            className="group p-4 rounded-full bg-ink-black-light border border-royal-gold/30 hover:border-royal-gold hover:bg-royal-gold/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5 text-royal-gold group-hover:scale-110 transition-transform" />
          </button>

          {/* Ruler Names */}
          <div className="flex gap-3 items-center overflow-x-auto max-w-md scrollbar-hide">
            {rulers.map((ruler, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (!isAnimating && idx !== currentIndex) {
                    const dir = idx > currentIndex ? "next" : "prev";
                    animateCardTransition(idx, dir);
                  }
                }}
                className={`transition-all duration-300 whitespace-nowrap ${
                  idx === currentIndex
                    ? "px-4 py-2 rounded-full bg-royal-gold/20 border border-royal-gold"
                    : "px-3 py-2 rounded-full hover:bg-royal-gold/10"
                }`}
              >
                <span
                  className={`text-sm transition-all duration-300 ${
                    idx === currentIndex
                      ? "text-royal-gold font-semibold"
                      : "text-porcelain-white-dark/50 hover:text-porcelain-white-dark"
                  }`}
                >
                  {ruler.name.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={nextRuler}
            disabled={isAnimating}
            className="group p-4 rounded-full bg-ink-black-light border border-royal-gold/30 hover:border-royal-gold hover:bg-royal-gold/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-5 h-5 text-royal-gold group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Swipe Indicator for Mobile */}
        <div className="text-center mt-6 lg:hidden">
          <p className="text-porcelain-white-dark/50 text-xs flex items-center justify-center gap-2">
            <ChevronLeft className="w-3 h-3" />
            Swipe to explore more rulers
            <ChevronRight className="w-3 h-3" />
          </p>
        </div>
      </div>
    </section>
  );
}
