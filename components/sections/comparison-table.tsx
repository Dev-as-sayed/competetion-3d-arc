"use client";

import { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import {
  ChevronDown,
  ChevronUp,
  Users,
  Award,
  Crown,
  Calendar,
  Globe,
  Flag,
  Scale,
  Building2,
  Zap,
  Trophy,
  ArrowLeftRight,
} from "lucide-react";

interface Dynasty {
  name: string;
  duration?: number;
  territory?: string;
  population?: string;
  achievements?: string[];
  founder?: string;
  government?: string;
  period?: string;
  historicalContext?: string;
}

interface ComparisonTableProps {
  dynasties: Dynasty[];
}

const metrics = [
  { icon: <Calendar className="h-4 w-4" />, label: "Duration (years)", key: "duration", color: "gold" },
  { icon: <Globe className="h-4 w-4" />, label: "Max Territory", key: "territory", color: "gold" },
  { icon: <Users className="h-4 w-4" />, label: "Peak Population", key: "population", color: "gold" },
  { icon: <Award className="h-4 w-4" />, label: "Major Achievements", key: "achievements", color: "gold" },
  { icon: <Flag className="h-4 w-4" />, label: "Founder", key: "founder", color: "jade" },
  { icon: <Scale className="h-4 w-4" />, label: "Government Type", key: "government", color: "jade" },
];

export function ComparisonTable({ dynasties }: ComparisonTableProps) {
  const [expanded, setExpanded] = useState(false);
  const [compareIds, setCompareIds] = useState([0, 1]);
  const [hoveredMetric, setHoveredMetric] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Three.js Background
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(
      45,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 3, 10);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // Create 3D bars
    const barColors = [0xd4af37, 0x8c1c13, 0x2e8b57];
    const barPositions = [-2.5, 0, 2.5];
    const bars: THREE.Mesh[] = [];

    barPositions.forEach((x, idx) => {
      const height = 1 + Math.random() * 1.5;
      const geometry = new THREE.BoxGeometry(0.8, height, 0.8);
      const material = new THREE.MeshStandardMaterial({
        color: barColors[idx % barColors.length],
        metalness: 0.7,
        roughness: 0.3,
        emissive: idx === 0 ? 0xd4af37 : 0x000000,
        emissiveIntensity: 0.1,
      });
      const bar = new THREE.Mesh(geometry, material);
      bar.position.set(x, height / 2 - 1, -2);
      bar.castShadow = true;
      scene.add(bar);
      bars.push(bar);
    });

    // Add particles
    const particleCount = 300;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 12;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 4;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.03,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x2a2a2a);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xd4af37, 1);
    mainLight.position.set(5, 10, 7);
    scene.add(mainLight);

    let time = 0;
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      time += 0.016;

      bars.forEach((bar, idx) => {
        bar.rotation.y = Math.sin(time * 0.5 + idx) * 0.1;
      });

      particles.rotation.y += 0.002;
      camera.position.x = Math.sin(time * 0.1) * 0.2;
      camera.lookAt(0, 0, 0);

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

  const getMetricValue = (dynasty: Dynasty, key: string): string | number => {
    if (key === "achievements") {
      return dynasty.achievements?.length || 0;
    }
    return (dynasty as Record<string, unknown>)[key] as string | number || "N/A";
  };

  const formatValue = (value: string | number, metricKey: string): string => {
    if (metricKey === "achievements" && typeof value === "number") return `${value}+ achievements`;
    return String(value);
  };

  const selectedDynasties = dynasties.filter((_, idx) => compareIds.includes(idx));
  const winner =
    (selectedDynasties[0]?.duration || 0) > (selectedDynasties[1]?.duration || 0) ? 0 : 1;

  const getComparisonPercentage = (metricKey: string): [number, number] => {
    const val1 = parseFloat(String(getMetricValue(selectedDynasties[0], metricKey))) || 0;
    const val2 = parseFloat(String(getMetricValue(selectedDynasties[1], metricKey))) || 0;
    const max = Math.max(val1, val2);
    if (max === 0) return [50, 50];
    return [(val1 / max) * 100, (val2 / max) * 100];
  };

  const handleSelectorChange = (idx: number, value: number) => {
    const newIds = [...compareIds];
    newIds[idx] = value;
    setCompareIds(newIds);
    gsap.to(`.selector-${idx}`, {
      scale: 1.02,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
    });
  };

  return (
    <section ref={sectionRef} className="relative w-full py-20 overflow-hidden">
      {/* Three.js Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-30"
        style={{ zIndex: 0 }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-ink-black via-ink-black-light/50 to-ink-black" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <ArrowLeftRight className="w-8 h-8 text-royal-gold" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-imperial-red via-royal-gold to-royal-gold bg-clip-text text-transparent">
              Dynasty Comparison
            </h2>
          </div>
          <p className="text-porcelain-white-dark max-w-2xl mx-auto text-lg">
            Analyze and contrast the greatest empires side by side
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-imperial-red via-royal-gold to-imperial-red mx-auto mt-6 rounded-full" />
        </div>

        {/* Dynasty Selectors */}
        <div className="relative flex flex-col md:flex-row gap-6 mb-12 justify-center items-center">
          {[0, 1].map((idx) => (
            <div key={idx} className="flex-1 max-w-md w-full">
              <label className="block text-royal-gold text-sm mb-2 font-semibold">
                {idx === 0 ? "First Dynasty" : "Second Dynasty"}
              </label>
              <select
                value={compareIds[idx]}
                onChange={(e) => handleSelectorChange(idx, parseInt(e.target.value))}
                className={`selector-${idx} w-full px-5 py-3.5 bg-ink-black-light border-2 border-royal-gold/30 rounded-xl text-porcelain-white focus:border-royal-gold focus:outline-none transition-all duration-300 cursor-pointer hover:border-royal-gold/60 appearance-none`}
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23d4af37' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 1rem center",
                }}
              >
                {dynasties.map((dynasty, i) => (
                  <option key={i} value={i} className="bg-ink-black">
                    {dynasty.name}
                  </option>
                ))}
              </select>
            </div>
          ))}

          {/* VS Badge */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-imperial-red to-royal-gold rounded-full p-4 shadow-[0_0_30px_rgba(212,175,55,0.3)] z-10 hidden md:flex items-center justify-center">
            <Zap className="w-5 h-5 text-porcelain-white" />
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="grid md:hidden gap-6 mb-8">
          {selectedDynasties.map((dynasty, idx) => (
            <div
              key={idx}
              className="bg-ink-black-light/80 backdrop-blur-sm rounded-2xl border border-royal-gold/20 p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Crown className={`w-5 h-5 ${idx === winner ? "text-royal-gold" : "text-royal-gold/50"}`} />
                <h3 className="text-xl font-bold text-porcelain-white">{dynasty.name}</h3>
                {idx === winner && (
                  <span className="ml-auto text-xs px-3 py-1 bg-royal-gold/20 rounded-full text-royal-gold font-semibold">
                    Winner
                  </span>
                )}
              </div>
              <div className="space-y-3">
                {metrics.map((metric) => (
                  <div
                    key={metric.key}
                    className="flex justify-between items-center py-3 border-b border-royal-gold/10"
                  >
                    <div className="flex items-center gap-2 text-royal-gold text-sm">
                      {metric.icon}
                      <span>{metric.label}</span>
                    </div>
                    <span className="text-porcelain-white font-semibold">
                      {formatValue(getMetricValue(dynasty, metric.key), metric.key)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Comparison Table */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-royal-gold/20 bg-ink-black-light/80 backdrop-blur-sm">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-royal-gold/30">
                <th className="text-left py-5 px-6 text-royal-gold font-semibold text-lg">
                  Metric
                </th>
                {selectedDynasties.map((dynasty, idx) => (
                  <th
                    key={idx}
                    className={`text-left py-5 px-6 text-xl font-bold transition-all duration-300 ${
                      idx === winner ? "text-royal-gold" : "text-porcelain-white"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {dynasty.name}
                      {idx === winner && <Trophy className="w-5 h-5 text-royal-gold" />}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {metrics.map((metric, idx) => {
                const [percent1, percent2] = getComparisonPercentage(metric.key);
                const value1 = getMetricValue(selectedDynasties[0], metric.key);
                const value2 = getMetricValue(selectedDynasties[1], metric.key);

                return (
                  <tr
                    key={idx}
                    onMouseEnter={() => setHoveredMetric(metric.key)}
                    onMouseLeave={() => setHoveredMetric(null)}
                    className="border-b border-royal-gold/10 hover:bg-royal-gold/5 transition-all duration-300 group"
                  >
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-3 text-royal-gold">
                        <div className="p-2.5 rounded-lg bg-royal-gold/10 group-hover:bg-royal-gold/20 transition-colors">
                          {metric.icon}
                        </div>
                        <span className="font-semibold">{metric.label}</span>
                      </div>
                    </td>

                    <td className="py-5 px-6">
                      <div className="space-y-2">
                        <div className="text-porcelain-white font-semibold text-lg">
                          {formatValue(value1, metric.key)}
                        </div>
                        {metric.key !== "founder" && metric.key !== "government" && (
                          <div className="w-full h-2 bg-ink-black rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-imperial-red to-royal-gold rounded-full transition-all duration-500"
                              style={{ width: `${percent1}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="py-5 px-6">
                      <div className="space-y-2">
                        <div className="text-porcelain-white font-semibold text-lg">
                          {formatValue(value2, metric.key)}
                        </div>
                        {metric.key !== "founder" && metric.key !== "government" && (
                          <div className="w-full h-2 bg-ink-black rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-imperial-red to-royal-gold rounded-full transition-all duration-500"
                              style={{ width: `${percent2}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Expandable Historical Context */}
        <div className="mt-8">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full md:w-auto mx-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-ink-black-light border border-royal-gold/30 hover:border-royal-gold hover:bg-royal-gold/10 transition-all duration-300 group"
          >
            <span className="text-royal-gold font-semibold">
              {expanded ? "Hide Historical Context" : "Show Historical Context"}
            </span>
            {expanded ? (
              <ChevronUp className="h-5 w-5 text-royal-gold group-hover:-translate-y-0.5 transition-transform" />
            ) : (
              <ChevronDown className="h-5 w-5 text-royal-gold group-hover:translate-y-0.5 transition-transform" />
            )}
          </button>

          {expanded && (
            <div className="mt-6 grid md:grid-cols-2 gap-6 p-6 rounded-2xl bg-ink-black-light/80 backdrop-blur-sm border border-royal-gold/20 animate-in fade-in slide-in-from-top-4 duration-500">
              {selectedDynasties.map((dynasty, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-royal-gold" />
                    <h4 className="text-xl font-bold text-royal-gold">{dynasty.name}</h4>
                  </div>
                  <p className="text-porcelain-white-dark leading-relaxed">
                    {dynasty.historicalContext || "No additional context available."}
                  </p>
                  <div className="flex items-center gap-4 pt-3">
                    <div className="flex items-center gap-1.5 text-sm text-porcelain-white-dark">
                      <Calendar className="h-4 w-4 text-royal-gold" />
                      <span>{dynasty.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-porcelain-white-dark">
                      <Crown className="h-4 w-4 text-royal-gold" />
                      <span>Founder: {dynasty.founder}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Winner Badge */}
        {selectedDynasties.length === 2 && (
          <div className="mt-10">
            <div className="relative p-6 rounded-2xl bg-gradient-to-r from-imperial-red/10 to-royal-gold/10 border border-royal-gold/30 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-imperial-red/5 to-royal-gold/5" />
              <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Trophy className="w-10 h-10 text-royal-gold animate-pulse" />
                  <div>
                    <p className="text-royal-gold font-bold text-xl">
                      {selectedDynasties[winner].name}
                    </p>
                    <p className="text-porcelain-white-dark text-sm">
                      Had the longest reign in history
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <p className="text-royal-gold text-3xl font-bold">
                      {selectedDynasties[winner].duration}
                    </p>
                    <p className="text-porcelain-white-dark text-xs">Years</p>
                  </div>
                  <div className="text-center">
                    <p className="text-royal-gold text-3xl font-bold">
                      {selectedDynasties[winner].achievements?.length || 0}+
                    </p>
                    <p className="text-porcelain-white-dark text-xs">Achievements</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
