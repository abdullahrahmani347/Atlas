"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  Environment,
  Stars,
  Sparkles,
  OrbitControls,
  MeshDistortMaterial,
  Trail,
} from "@react-three/drei";
import * as THREE from "three";

/* ----------------------------- Core 3D pieces ----------------------------- */

function FloatingIsland() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.15;
    groupRef.current.rotation.y = t * 0.08;
  });

  return (
    <group ref={groupRef}>
      {/* Island base — distorted sphere */}
      <mesh castShadow receiveShadow position={[0, -0.4, 0]} scale={1.4}>
        <icosahedronGeometry args={[1, 6]} />
        <MeshDistortMaterial
          color="#7C3AED"
          emissive="#4C1D95"
          emissiveIntensity={0.35}
          roughness={0.25}
          metalness={0.6}
          distort={0.32}
          speed={1.4}
        />
      </mesh>

      {/* Glowing core */}
      <mesh position={[0, -0.4, 0]} scale={0.85}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.18} />
      </mesh>

      {/* Top crystal */}
      <mesh position={[0, 0.55, 0]} rotation={[0.2, 0.5, 0]} scale={0.5}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#06B6D4"
          emissive="#06B6D4"
          emissiveIntensity={0.6}
          metalness={0.9}
          roughness={0.1}
          flatShading
        />
      </mesh>

      {/* Inner glow ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <torusGeometry args={[1.7, 0.025, 16, 100]} />
        <meshBasicMaterial color="#EC4899" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

interface OrbitCardProps {
  radius: number;
  speed: number;
  offset: number;
  tilt: number;
  color: string;
  label: string;
}

function OrbitCard({ radius, speed, offset, tilt, color, label }: OrbitCardProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * speed + offset;
    const x = Math.cos(t) * radius;
    const z = Math.sin(t) * radius;
    const y = Math.sin(t * 0.6) * 0.4 + tilt;
    ref.current.position.set(x, y, z);
    ref.current.rotation.y = -t + Math.PI / 2;
    ref.current.rotation.z = Math.sin(t * 0.4) * 0.1;
  });

  return (
    <group ref={ref}>
      <Float speed={3} rotationIntensity={0.4} floatIntensity={0.4}>
        {/* Card body */}
        <mesh castShadow>
          <boxGeometry args={[0.95, 0.6, 0.04]} />
          <meshStandardMaterial
            color="#0a0a1f"
            emissive={color}
            emissiveIntensity={0.25}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
        {/* Card front panel */}
        <mesh position={[0, 0, 0.025]}>
          <planeGeometry args={[0.85, 0.5]} />
          <meshBasicMaterial color={color} transparent opacity={0.18} />
        </mesh>
        {/* Glow strip */}
        <mesh position={[0, 0.18, 0.026]}>
          <planeGeometry args={[0.65, 0.04]} />
          <meshBasicMaterial color={color} />
        </mesh>
        {/* Mini blocks representing content */}
        <mesh position={[-0.25, 0.05, 0.026]}>
          <planeGeometry args={[0.3, 0.03]} />
          <meshBasicMaterial color={color} transparent opacity={0.7} />
        </mesh>
        <mesh position={[-0.25, -0.04, 0.026]}>
          <planeGeometry args={[0.45, 0.025]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
        </mesh>
        <mesh position={[-0.27, -0.13, 0.026]}>
          <planeGeometry args={[0.4, 0.02]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.25} />
        </mesh>
      </Float>
      {/* Trail */}
      <Trail
        width={1.2}
        length={6}
        color={color}
        attenuation={(t) => t * t}
      >
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </Trail>
      {/* Label sprite */}
      <LabelSprite text={label} color={color} position={[0, -0.45, 0]} />
    </group>
  );
}

function LabelSprite({
  text,
  color,
  position,
}: {
  text: string;
  color: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "rgba(0,0,0,0)";
    ctx.fillRect(0, 0, 256, 64);
    ctx.font = "bold 28px Geist, system-ui, sans-serif";
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
    ctx.fillText(text, 128, 32);
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }, [text, color]);

  return (
    <sprite position={position} scale={[0.6, 0.15, 1]}>
      <spriteMaterial map={texture} transparent depthWrite={false} />
    </sprite>
  );
}

function OrbitRings() {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = clock.getElapsedTime() * 0.05;
  });
  return (
    <group ref={ref} rotation={[Math.PI / 2.4, 0, 0]}>
      <mesh>
        <torusGeometry args={[2.2, 0.008, 16, 120]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.4} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.7, 0.005, 16, 120]} />
        <meshBasicMaterial color="#06B6D4" transparent opacity={0.3} />
      </mesh>
      <mesh>
        <torusGeometry args={[3.2, 0.004, 16, 120]} />
        <meshBasicMaterial color="#EC4899" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

function MouseLight() {
  const ref = useRef<THREE.PointLight>(null);
  const { pointer } = useThree();
  useFrame(() => {
    if (!ref.current) return;
    ref.current.position.x = pointer.x * 6;
    ref.current.position.y = pointer.y * 4 + 1;
  });
  return (
    <pointLight
      ref={ref}
      color="#06B6D4"
      intensity={3}
      distance={12}
      decay={2}
      position={[0, 1, 3]}
    />
  );
}

function ParticleField() {
  return (
    <>
      <Sparkles
        count={120}
        scale={12}
        size={2}
        speed={0.3}
        opacity={0.7}
        color="#A78BFA"
      />
      <Sparkles
        count={60}
        scale={8}
        size={3}
        speed={0.2}
        opacity={0.5}
        color="#22D3EE"
      />
    </>
  );
}

function SceneContents() {
  const cards: OrbitCardProps[] = [
    { radius: 2.2, speed: 0.5, offset: 0, tilt: 0.1, color: "#7C3AED", label: "Designer" },
    { radius: 2.2, speed: 0.5, offset: (Math.PI * 2) / 3, tilt: -0.3, color: "#06B6D4", label: "Developer" },
    { radius: 2.2, speed: 0.5, offset: (Math.PI * 4) / 3, tilt: 0.2, color: "#EC4899", label: "Founder" },
    { radius: 3.0, speed: -0.32, offset: 0.4, tilt: 0.4, color: "#F59E0B", label: "Writer" },
    { radius: 3.0, speed: -0.32, offset: 0.4 + Math.PI, tilt: -0.5, color: "#10B981", label: "Artist" },
  ];

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#A78BFA" castShadow />
      <pointLight position={[-5, -3, -5]} intensity={1.4} color="#EC4899" />
      <MouseLight />
      <Suspense fallback={null}>
        <FloatingIsland />
        <OrbitRings />
        {cards.map((c, i) => (
          <OrbitCard key={i} {...c} />
        ))}
        <ParticleField />
        <Stars
          radius={50}
          depth={50}
          count={1500}
          factor={3}
          saturation={0.5}
          fade
          speed={0.5}
        />
        <Environment preset="night" />
      </Suspense>
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 1, 7], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <SceneContents />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.4}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.8}
      />
    </Canvas>
  );
}
