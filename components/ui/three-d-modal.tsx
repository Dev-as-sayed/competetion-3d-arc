"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { X, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

interface Dynasty {
  id?: string;
  name: string;
  region: string;
  color?: string;
}

interface ThreeDModalProps {
  dynasty: Dynasty;
  onClose: () => void;
}

export function ThreeDModal({ dynasty, onClose }: ThreeDModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const modelRef = useRef<THREE.Group | null>(null);
  const isDraggingRef = useRef(false);
  const previousMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      50,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 2, 6);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
    });
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;

    // Create dynasty-themed 3D model (pagoda/temple structure)
    const modelGroup = new THREE.Group();

    // Gold material
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.9,
      roughness: 0.2,
    });

    // Red material
    const redMaterial = new THREE.MeshStandardMaterial({
      color: 0x8c1c13,
      metalness: 0.3,
      roughness: 0.6,
    });

    // Jade material
    const jadeMaterial = new THREE.MeshStandardMaterial({
      color: 0x2e8b57,
      metalness: 0.4,
      roughness: 0.5,
    });

    // Base platform
    const baseGeo = new THREE.CylinderGeometry(2, 2.2, 0.3, 8);
    const base = new THREE.Mesh(baseGeo, goldMaterial);
    base.position.y = -1;
    base.castShadow = true;
    base.receiveShadow = true;
    modelGroup.add(base);

    // Build pagoda tiers
    const tierCount = 5;
    for (let i = 0; i < tierCount; i++) {
      const tierScale = 1 - i * 0.15;
      const tierHeight = 0.4;
      const yPos = -0.7 + i * 0.5;

      // Tier body
      const tierGeo = new THREE.BoxGeometry(tierScale * 1.5, tierHeight, tierScale * 1.5);
      const tier = new THREE.Mesh(tierGeo, i % 2 === 0 ? redMaterial : jadeMaterial);
      tier.position.y = yPos;
      tier.castShadow = true;
      modelGroup.add(tier);

      // Roof
      const roofGeo = new THREE.ConeGeometry(tierScale * 1.2, 0.3, 4);
      const roof = new THREE.Mesh(roofGeo, goldMaterial);
      roof.position.y = yPos + tierHeight / 2 + 0.15;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      modelGroup.add(roof);
    }

    // Top spire
    const spireGeo = new THREE.ConeGeometry(0.1, 0.5, 8);
    const spire = new THREE.Mesh(spireGeo, goldMaterial);
    spire.position.y = 1.8;
    modelGroup.add(spire);

    // Add floating particles around the model
    const particleCount = 100;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2 + Math.random() * 2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.05,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    modelGroup.add(particles);

    scene.add(modelGroup);
    modelRef.current = modelGroup;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1);
    mainLight.position.set(5, 10, 5);
    mainLight.castShadow = true;
    scene.add(mainLight);

    const goldLight = new THREE.PointLight(0xd4af37, 0.8, 10);
    goldLight.position.set(0, 2, 3);
    scene.add(goldLight);

    const redLight = new THREE.PointLight(0x8c1c13, 0.5, 10);
    redLight.position.set(-3, 1, -3);
    scene.add(redLight);

    // Floor
    const floorGeo = new THREE.CircleGeometry(5, 32);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.8,
      roughness: 0.4,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.15;
    floor.receiveShadow = true;
    scene.add(floor);

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      if (modelRef.current && !isDraggingRef.current) {
        modelRef.current.rotation.y += 0.005;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Mouse controls
    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !modelRef.current) return;
      
      const deltaX = e.clientX - previousMouseRef.current.x;
      const deltaY = e.clientY - previousMouseRef.current.y;
      
      modelRef.current.rotation.y += deltaX * 0.01;
      modelRef.current.rotation.x += deltaY * 0.01;
      
      previousMouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleWheel = (e: WheelEvent) => {
      if (!cameraRef.current) return;
      cameraRef.current.position.z += e.deltaY * 0.01;
      cameraRef.current.position.z = Math.max(3, Math.min(10, cameraRef.current.position.z));
    };

    // Resize handler
    const handleResize = () => {
      if (!canvasRef.current || !cameraRef.current || !rendererRef.current) return;
      const width = canvasRef.current.clientWidth;
      const height = canvasRef.current.clientHeight;
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };

    canvasRef.current.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mousemove", handleMouseMove);
    canvasRef.current.addEventListener("wheel", handleWheel);
    window.addEventListener("resize", handleResize);

    // Close on Escape
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);

    return () => {
      cancelAnimationFrame(animationId);
      canvasRef.current?.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mousemove", handleMouseMove);
      canvasRef.current?.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleEscape);
      renderer.dispose();
    };
  }, [onClose]);

  const resetView = () => {
    if (modelRef.current && cameraRef.current) {
      modelRef.current.rotation.set(0, 0, 0);
      cameraRef.current.position.set(0, 2, 6);
    }
  };

  const zoom = (direction: "in" | "out") => {
    if (!cameraRef.current) return;
    const delta = direction === "in" ? -0.5 : 0.5;
    cameraRef.current.position.z += delta;
    cameraRef.current.position.z = Math.max(3, Math.min(10, cameraRef.current.position.z));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink-black/95 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-4xl aspect-video overflow-hidden rounded-2xl border border-royal-gold/30 shadow-[0_0_60px_rgba(212,175,55,0.2)]">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-ink-black/80 to-transparent">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-royal-gold text-sm font-semibold uppercase tracking-wider">3D Model View</p>
              <h3 className="text-2xl font-bold text-porcelain-white">{dynasty.name}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-ink-black/50 border border-royal-gold/30 text-porcelain-white hover:bg-royal-gold/20 hover:text-royal-gold transition-all duration-300"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
        />

        {/* Controls */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
          <button
            onClick={() => zoom("out")}
            className="p-3 rounded-full bg-ink-black/80 border border-royal-gold/30 text-porcelain-white hover:bg-royal-gold/20 hover:text-royal-gold transition-all duration-300"
            title="Zoom Out"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            onClick={resetView}
            className="px-4 py-3 rounded-full bg-ink-black/80 border border-royal-gold/30 text-porcelain-white hover:bg-royal-gold/20 hover:text-royal-gold transition-all duration-300 flex items-center gap-2"
            title="Reset View"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="text-sm font-medium">Reset</span>
          </button>
          <button
            onClick={() => zoom("in")}
            className="p-3 rounded-full bg-ink-black/80 border border-royal-gold/30 text-porcelain-white hover:bg-royal-gold/20 hover:text-royal-gold transition-all duration-300"
            title="Zoom In"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>

        {/* Instructions */}
        <div className="absolute bottom-4 right-4 text-xs text-porcelain-white-dark bg-ink-black/60 px-3 py-2 rounded-lg">
          Drag to rotate | Scroll to zoom
        </div>
      </div>
    </div>
  );
}
