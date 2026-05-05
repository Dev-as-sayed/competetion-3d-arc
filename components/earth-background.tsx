"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function EarthBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const earthRef = useRef<THREE.Mesh | null>(null);
  const atmosphereRef = useRef<THREE.Mesh | null>(null);
  const starsRef = useRef<THREE.Points | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 3;
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create Earth sphere with custom shader for ancient map look
    const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
    
    // Custom shader material for stylized earth
    const earthMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        imperialRed: { value: new THREE.Color(0x8b2323) },
        royalGold: { value: new THREE.Color(0xd4a84b) },
        jadeGreen: { value: new THREE.Color(0x2e8b57) },
        inkBlack: { value: new THREE.Color(0x1a1a1a) },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 imperialRed;
        uniform vec3 royalGold;
        uniform vec3 jadeGreen;
        uniform vec3 inkBlack;
        
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        
        // Simplex noise functions
        vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
        vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
        
        float snoise(vec3 v) {
          const vec2 C = vec2(1.0/6.0, 1.0/3.0);
          const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
          
          vec3 i  = floor(v + dot(v, C.yyy));
          vec3 x0 = v - i + dot(i, C.xxx);
          
          vec3 g = step(x0.yzx, x0.xyz);
          vec3 l = 1.0 - g;
          vec3 i1 = min(g.xyz, l.zxy);
          vec3 i2 = max(g.xyz, l.zxy);
          
          vec3 x1 = x0 - i1 + C.xxx;
          vec3 x2 = x0 - i2 + C.yyy;
          vec3 x3 = x0 - D.yyy;
          
          i = mod289(i);
          vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
            
          float n_ = 0.142857142857;
          vec3 ns = n_ * D.wyz - D.xzx;
          
          vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
          
          vec4 x_ = floor(j * ns.z);
          vec4 y_ = floor(j - 7.0 * x_);
          
          vec4 x = x_ *ns.x + ns.yyyy;
          vec4 y = y_ *ns.x + ns.yyyy;
          vec4 h = 1.0 - abs(x) - abs(y);
          
          vec4 b0 = vec4(x.xy, y.xy);
          vec4 b1 = vec4(x.zw, y.zw);
          
          vec4 s0 = floor(b0)*2.0 + 1.0;
          vec4 s1 = floor(b1)*2.0 + 1.0;
          vec4 sh = -step(h, vec4(0.0));
          
          vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
          vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
          
          vec3 p0 = vec3(a0.xy, h.x);
          vec3 p1 = vec3(a0.zw, h.y);
          vec3 p2 = vec3(a1.xy, h.z);
          vec3 p3 = vec3(a1.zw, h.w);
          
          vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
          p0 *= norm.x;
          p1 *= norm.y;
          p2 *= norm.z;
          p3 *= norm.w;
          
          vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
          m = m * m;
          return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
        }
        
        void main() {
          // Create continent-like patterns
          float slowTime = time * 0.05;
          vec3 noisePos = vPosition * 2.0;
          
          float continent = snoise(noisePos + slowTime * 0.1);
          continent += snoise(noisePos * 2.0 + slowTime * 0.2) * 0.5;
          continent += snoise(noisePos * 4.0 + slowTime * 0.3) * 0.25;
          continent = smoothstep(-0.2, 0.5, continent);
          
          // Create ancient trade routes (lines)
          float routes = abs(sin(vPosition.x * 10.0 + time * 0.3)) * 
                        abs(sin(vPosition.y * 10.0 + time * 0.2));
          routes = smoothstep(0.9, 1.0, routes);
          
          // Dynasty territories with noise
          float territory1 = snoise(vPosition * 3.0 + vec3(0.0, 0.0, slowTime));
          float territory2 = snoise(vPosition * 3.0 + vec3(2.0, 0.0, slowTime));
          
          // Color mixing
          vec3 ocean = inkBlack * 0.8;
          vec3 land = mix(imperialRed, jadeGreen, smoothstep(-0.3, 0.3, territory1));
          land = mix(land, royalGold * 0.8, smoothstep(0.2, 0.8, territory2) * 0.5);
          
          // Final land/ocean mix
          vec3 earthColor = mix(ocean, land, continent);
          
          // Add route highlights
          earthColor += royalGold * routes * 0.5;
          
          // Rim lighting
          float rim = 1.0 - dot(vNormal, vec3(0.0, 0.0, 1.0));
          rim = pow(rim, 3.0);
          earthColor += royalGold * rim * 0.3;
          
          // Subtle grid lines (ancient map style)
          float gridLat = abs(sin(vUv.y * 3.14159 * 12.0));
          float gridLon = abs(sin(vUv.x * 3.14159 * 24.0));
          float grid = smoothstep(0.97, 1.0, gridLat) + smoothstep(0.97, 1.0, gridLon);
          earthColor += royalGold * grid * 0.1;
          
          gl_FragColor = vec4(earthColor, 0.95);
        }
      `,
      transparent: true,
    });

    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    earth.rotation.z = 0.2;
    scene.add(earth);
    earthRef.current = earth;

    // Atmosphere glow
    const atmosphereGeometry = new THREE.SphereGeometry(1.15, 64, 64);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      uniforms: {
        glowColor: { value: new THREE.Color(0xd4a84b) },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
          gl_FragColor = vec4(glowColor, intensity * 0.4);
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
    });

    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    scene.add(atmosphere);
    atmosphereRef.current = atmosphere;

    // Stars background
    const starsGeometry = new THREE.BufferGeometry();
    const starCount = 3000;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    
    const goldColor = new THREE.Color(0xd4a84b);
    const whiteColor = new THREE.Color(0xf5f5dc);
    
    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      const radius = 50 + Math.random() * 100;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);
      
      // Mix gold and white stars
      const starColor = Math.random() > 0.7 ? goldColor : whiteColor;
      colors[i3] = starColor.r;
      colors[i3 + 1] = starColor.g;
      colors[i3 + 2] = starColor.b;
    }
    
    starsGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starsGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    
    const starsMaterial = new THREE.PointsMaterial({
      size: 0.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
    });
    
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
    starsRef.current = stars;

    // Orbit rings (Silk Road paths)
    const createOrbitRing = (radius: number, color: THREE.Color, segments: number) => {
      const ringGeometry = new THREE.BufferGeometry();
      const ringPositions = [];
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        ringPositions.push(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.3,
          Math.sin(angle) * radius
        );
      }
      ringGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(ringPositions, 3)
      );
      const ringMaterial = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.3,
      });
      return new THREE.Line(ringGeometry, ringMaterial);
    };

    const ring1 = createOrbitRing(1.8, new THREE.Color(0xd4a84b), 100);
    const ring2 = createOrbitRing(2.2, new THREE.Color(0x8b2323), 100);
    const ring3 = createOrbitRing(2.6, new THREE.Color(0x2e8b57), 100);
    ring1.rotation.x = Math.PI / 6;
    ring2.rotation.x = -Math.PI / 4;
    ring3.rotation.x = Math.PI / 3;
    scene.add(ring1, ring2, ring3);

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Resize handler
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    let time = 0;
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      time += 0.01;

      // Update earth shader time
      if (earthRef.current) {
        (earthRef.current.material as THREE.ShaderMaterial).uniforms.time.value = time;
        earthRef.current.rotation.y += 0.001;
        // Subtle tilt based on mouse
        earthRef.current.rotation.x = 0.2 + mouseY * 0.1;
        earthRef.current.rotation.z = mouseX * 0.1;
      }

      if (atmosphereRef.current) {
        atmosphereRef.current.rotation.y += 0.001;
      }

      if (starsRef.current) {
        starsRef.current.rotation.y += 0.0002;
      }

      // Rotate rings
      ring1.rotation.z += 0.002;
      ring2.rotation.z -= 0.0015;
      ring3.rotation.z += 0.001;

      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
      aria-hidden="true"
    />
  );
}
