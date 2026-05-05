"use client";

import { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import {
  Building2,
  BookOpen,
  Landmark,
  Award,
  Sparkles,
  Globe2,
  Clock,
  Shield,
  Heart,
  Scale,
  Palette,
  Microscope,
  Zap,
  ChevronRight,
  Crown,
} from "lucide-react";

interface LegacyItem {
  name: string;
  dynasty: string;
  impact: string;
  year: string;
  location: string;
  icon: React.ReactNode;
}

interface LegacyCategory {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  items: LegacyItem[];
}

const legacyData: Record<string, LegacyCategory> = {
  architecture: {
    icon: <Building2 className="h-6 w-6" />,
    title: "Architectural Marvels",
    description: "Structures that defied time and continue to inspire",
    color: "gold",
    items: [
      {
        name: "Great Wall of China",
        dynasty: "Ming Dynasty",
        impact: "World's longest fortification spanning 13,000+ miles",
        year: "1368-1644",
        location: "China",
        icon: <Building2 className="h-4 w-4" />,
      },
      {
        name: "Forbidden City",
        dynasty: "Ming/Qing",
        impact: "Largest ancient palatial structure with 980 buildings",
        year: "1406-1420",
        location: "Beijing",
        icon: <Landmark className="h-4 w-4" />,
      },
      {
        name: "Colosseum",
        dynasty: "Flavian",
        impact: "Icon of Roman engineering with 50,000 capacity",
        year: "70-80 AD",
        location: "Rome",
        icon: <Building2 className="h-4 w-4" />,
      },
      {
        name: "Taj Mahal",
        dynasty: "Mughal",
        impact: "Masterpiece of Indo-Islamic architecture",
        year: "1632-1653",
        location: "Agra",
        icon: <Heart className="h-4 w-4" />,
      },
      {
        name: "Angkor Wat",
        dynasty: "Khmer",
        impact: "Largest religious monument in the world",
        year: "1113-1150",
        location: "Cambodia",
        icon: <Building2 className="h-4 w-4" />,
      },
      {
        name: "Machu Picchu",
        dynasty: "Inca",
        impact: "Masterpiece of engineering and astronomy",
        year: "1450",
        location: "Peru",
        icon: <Globe2 className="h-4 w-4" />,
      },
    ],
  },
  governance: {
    icon: <Landmark className="h-6 w-6" />,
    title: "Governance & Law",
    description: "Systems that shaped modern civilization",
    color: "red",
    items: [
      {
        name: "Civil Service Exam",
        dynasty: "Tang/Song",
        impact: "Merit-based bureaucracy, world's first system",
        year: "605 AD",
        location: "China",
        icon: <Scale className="h-4 w-4" />,
      },
      {
        name: "Code of Hammurabi",
        dynasty: "Babylonian",
        impact: "First written legal code in history",
        year: "1754 BCE",
        location: "Mesopotamia",
        icon: <Shield className="h-4 w-4" />,
      },
      {
        name: "Roman Law",
        dynasty: "Julio-Claudian",
        impact: "Foundation of Western legal systems",
        year: "450 BCE",
        location: "Rome",
        icon: <Landmark className="h-4 w-4" />,
      },
      {
        name: "Magna Carta",
        dynasty: "Plantagenet",
        impact: "Constitutional rights and due process",
        year: "1215",
        location: "England",
        icon: <Shield className="h-4 w-4" />,
      },
      {
        name: "Justinian Code",
        dynasty: "Byzantine",
        impact: "Systematized Roman law for centuries",
        year: "529-534 AD",
        location: "Constantinople",
        icon: <Scale className="h-4 w-4" />,
      },
      {
        name: "Mandate of Heaven",
        dynasty: "Zhou",
        impact: "Divine right to rule concept",
        year: "1046 BCE",
        location: "China",
        icon: <Crown className="h-4 w-4" />,
      },
    ],
  },
  culture: {
    icon: <BookOpen className="h-6 w-6" />,
    title: "Cultural Achievements",
    description: "Art, literature, and philosophy that transcend time",
    color: "jade",
    items: [
      {
        name: "Renaissance Art",
        dynasty: "Medici",
        impact: "Revolutionized European art with Da Vinci, Michelangelo",
        year: "14th-17th c",
        location: "Florence",
        icon: <Palette className="h-4 w-4" />,
      },
      {
        name: "Golden Age of Islam",
        dynasty: "Abbasid",
        impact: "Preserved and advanced knowledge across sciences",
        year: "8th-13th c",
        location: "Baghdad",
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        name: "Tang Poetry",
        dynasty: "Tang",
        impact: "Golden age of Chinese literature with Li Bai, Du Fu",
        year: "618-907",
        location: "China",
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        name: "Mayan Calendar",
        dynasty: "Mayan",
        impact: "Advanced astronomical understanding",
        year: "250-900 AD",
        location: "Mesoamerica",
        icon: <Clock className="h-4 w-4" />,
      },
      {
        name: "Greek Philosophy",
        dynasty: "Various",
        impact: "Foundation of Western thought",
        year: "5th c BCE",
        location: "Athens",
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        name: "Persian Poetry",
        dynasty: "Safavid",
        impact: "Rumi, Hafez and Sufi mysticism",
        year: "13th-14th c",
        location: "Persia",
        icon: <BookOpen className="h-4 w-4" />,
      },
    ],
  },
  innovation: {
    icon: <Award className="h-6 w-6" />,
    title: "Innovations & Discoveries",
    description: "Inventions that changed the course of history",
    color: "gold",
    items: [
      {
        name: "Printing Press",
        dynasty: "Tang/Song",
        impact: "Mass production of texts, democratized knowledge",
        year: "1040 AD",
        location: "China",
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        name: "Gunpowder",
        dynasty: "Tang",
        impact: "Changed warfare forever",
        year: "9th c",
        location: "China",
        icon: <Zap className="h-4 w-4" />,
      },
      {
        name: "Compass",
        dynasty: "Han/Tang",
        impact: "Enabled global exploration",
        year: "11th c",
        location: "China",
        icon: <Globe2 className="h-4 w-4" />,
      },
      {
        name: "Paper Money",
        dynasty: "Song",
        impact: "Revolutionized economics globally",
        year: "11th c",
        location: "China",
        icon: <Award className="h-4 w-4" />,
      },
      {
        name: "Algebra",
        dynasty: "Abbasid",
        impact: "Foundation of modern mathematics",
        year: "9th c",
        location: "Baghdad",
        icon: <Microscope className="h-4 w-4" />,
      },
      {
        name: "Steam Engine",
        dynasty: "Various",
        impact: "Industrial Revolution catalyst",
        year: "1st c AD",
        location: "Alexandria",
        icon: <Zap className="h-4 w-4" />,
      },
    ],
  },
};

const tabs = [
  { id: "architecture", label: "Architecture", icon: <Building2 className="h-4 w-4" /> },
  { id: "governance", label: "Governance", icon: <Landmark className="h-4 w-4" /> },
  { id: "culture", label: "Culture", icon: <BookOpen className="h-4 w-4" /> },
  { id: "innovation", label: "Innovation", icon: <Award className="h-4 w-4" /> },
];

export function LegacySection() {
  const [activeTab, setActiveTab] = useState("architecture");
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const currentData = legacyData[activeTab];

  // Three.js Background
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(
      50,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1, 8);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // Create floating particles
    const particleCount = 400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;

      const colorType = Math.random();
      if (colorType < 0.5) {
        colors[i * 3] = 0.85;
        colors[i * 3 + 1] = 0.69;
        colors[i * 3 + 2] = 0.22;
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

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, particleMaterial);
    scene.add(particles);

    // Add floating orbs
    const orbs: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const orbGeo = new THREE.SphereGeometry(0.08, 16, 16);
      const orbMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        emissive: 0xd4af37,
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.6,
      });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.userData = {
        speed: 0.5 + Math.random() * 0.5,
        radius: 3 + Math.random() * 2,
        angle: Math.random() * Math.PI * 2,
        yOffset: (Math.random() - 0.5) * 3,
      };
      scene.add(orb);
      orbs.push(orb);
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x2a2a2a);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xd4af37, 0.8);
    mainLight.position.set(5, 10, 7);
    scene.add(mainLight);

    let time = 0;
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      time += 0.016;

      particles.rotation.y += 0.001;
      particles.rotation.x = Math.sin(time * 0.1) * 0.05;

      orbs.forEach((orb) => {
        const data = orb.userData;
        orb.position.x = Math.cos(time * data.speed + data.angle) * data.radius;
        orb.position.z = Math.sin(time * data.speed + data.angle) * data.radius;
        orb.position.y = data.yOffset + Math.sin(time * 1.5) * 0.3;
      });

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

  // Animate items on tab change
  useEffect(() => {
    const items = document.querySelectorAll(".legacy-item");
    gsap.fromTo(
      items,
      { opacity: 0, scale: 0.95, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "back.out(0.3)",
      }
    );
  }, [activeTab]);

  return (
    <section ref={sectionRef} className="relative w-full py-20 overflow-hidden">
      {/* Three.js Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-40"
        style={{ zIndex: 0 }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-ink-black via-ink-black-light/50 to-ink-black" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-royal-gold animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-imperial-red via-royal-gold to-royal-gold bg-clip-text text-transparent">
              Eternal Legacy
            </h2>
          </div>
          <p className="text-porcelain-white-dark max-w-2xl mx-auto text-lg">
            How ancient dynasties continue to shape our modern world
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-imperial-red via-royal-gold to-imperial-red mx-auto mt-6 rounded-full" />
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`group relative flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 overflow-hidden font-medium ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-imperial-red to-royal-gold text-porcelain-white shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                  : "bg-ink-black-light text-porcelain-white-dark hover:bg-royal-gold/10 border border-royal-gold/20 hover:border-royal-gold/50"
              }`}
            >
              <span className="relative z-10">{tab.icon}</span>
              <span className="relative z-10">{tab.label}</span>
              {activeTab === tab.id && (
                <span className="absolute inset-0 bg-royal-gold/20 animate-pulse" />
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-ink-black-light/80 backdrop-blur-sm rounded-2xl border border-royal-gold/20 overflow-hidden shadow-[0_0_40px_rgba(212,175,55,0.1)]">
          {/* Tab Header */}
          <div className="p-6 border-b border-royal-gold/20 bg-gradient-to-r from-royal-gold/10 to-transparent">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-royal-gold/10 text-royal-gold">
                  {currentData.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-royal-gold">
                    {currentData.title}
                  </h3>
                  <p className="text-porcelain-white-dark text-sm mt-1">
                    {currentData.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-porcelain-white-dark">
                <Clock className="h-4 w-4 text-royal-gold" />
                <span>{currentData.items.length} remarkable achievements</span>
              </div>
            </div>
          </div>

          {/* Items Grid */}
          <div className="p-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {currentData.items.map((item, idx) => (
                <div
                  key={idx}
                  className="legacy-item group relative p-5 rounded-xl bg-ink-black border border-royal-gold/10 hover:border-royal-gold/40 transition-all duration-500 hover:-translate-y-1 cursor-pointer overflow-hidden"
                  onMouseEnter={() => setHoveredItem(idx)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {/* Animated background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-imperial-red/10 to-royal-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon and Year */}
                  <div className="relative flex items-start justify-between mb-3">
                    <div className="p-2.5 rounded-lg bg-royal-gold/10 text-royal-gold group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-royal-gold/10 text-royal-gold font-mono">
                      {item.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="relative text-lg font-bold text-porcelain-white group-hover:text-royal-gold transition-colors duration-300 mb-1">
                    {item.name}
                  </h4>

                  {/* Dynasty */}
                  <p className="relative text-royal-gold/70 text-xs mb-2 font-semibold tracking-wide uppercase">
                    {item.dynasty}
                  </p>

                  {/* Impact */}
                  <p className="relative text-porcelain-white-dark text-sm leading-relaxed">
                    {item.impact}
                  </p>

                  {/* Location */}
                  <div className="relative mt-3 flex items-center gap-1 text-xs text-porcelain-white-dark/50">
                    <Globe2 className="h-3 w-3" />
                    <span>{item.location}</span>
                  </div>

                  {/* Hover arrow */}
                  <ChevronRight
                    className={`absolute bottom-4 right-4 w-5 h-5 text-royal-gold transition-all duration-300 ${
                      hoveredItem === idx
                        ? "translate-x-1 opacity-100"
                        : "opacity-0"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
