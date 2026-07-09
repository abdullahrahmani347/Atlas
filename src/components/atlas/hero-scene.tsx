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
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.12;
    groupRef.current.rotation.y = t * 0.06;
  });

  return (
    <group ref={groupRef}>
      {/* Island base — distorted sphere */}
      <mesh castShadow receiveShadow position={[0, -0.4, 0]} scale={1.4}>
        <icosahedronGeometry args={[1, 6]} />
        <MeshDistortMaterial
          color="#1A1924"
          emissive="#FF5C39"
          emissiveIntensity={0.18}
          roughness={0.35}
          metalness={0.7}
          distort={0.28}
          speed={1.2}
        />
      </mesh>

      {/* Inner glow core */}
      <mesh position={[0, -0.4, 0]} scale={0.82}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#FF5C39" transparent opacity={0.14} />
      </mesh>

      {/* Top crystal */}
      <mesh position={[0, 0.55, 0]} rotation={[0.2, 0.5, 0]} scale={0.5}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#F2EFE6"
          emissive="#FF5C39"
          emissiveIntensity={0.35}
          metalness={0.85}
          roughness={0.15}
          flatShading
        />
      </mesh>

      {/* Glow ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <torusGeometry args={[1.7, 0.02, 16, 100]} />
        <meshBasicMaterial color="#FF5C39" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

interface OrbitCardProps {
  radius: number;
  speed: number;
  offset: number;
  tilt: number;
  label: string;
}

function OrbitCard({ radius, speed, offset, tilt, label }: OrbitCardProps) {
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
            color="#08070C"
            emissive="#FF5C39"
            emissiveIntensity={0.12}
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>
        {/* Card front panel */}
        <mesh position={[0, 0, 0.025]}>
          <planeGeometry args={[0.85, 0.5]} />
          <meshBasicMaterial color="#FF5C39" transparent opacity={0.10} />
        </mesh>
        {/* Glow strip */}
        <mesh position={[0, 0.18, 0.026]}>
          <planeGeometry args={[0.65, 0.035]} />
          <meshBasicMaterial color="#F2EFE6" />
        </mesh>
        {/* Mini content blocks */}
        <mesh position={[-0.25, 0.05, 0.026]}>
          <planeGeometry args={[0.3, 0.025]} />
          <meshBasicMaterial color="#F2EFE6" transparent opacity={0.7} />
        </mesh>
        <mesh position={[-0.25, -0.04, 0.026]}>
          <planeGeometry args={[0.45, 0.02]} />
          <meshBasicMaterial color="#F2EFE6" transparent opacity={0.35} />
        </mesh>
        <mesh position={[-0.27, -0.13, 0.026]}>
          <planeGeometry args={[0.4, 0.018]} />
          <meshBasicMaterial color="#F2EFE6" transparent opacity={0.22} />
        </mesh>
      </Float>
      <Trail
        width={1.0}
        length={5}
        color="#FF5C39"
        attenuation={(t) => t * t}
      >
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshBasicMaterial color="#FF5C39" />
        </mesh>
      </Trail>
      <LabelSprite text={label} position={[0, -0.45, 0]} />
    </group>
  );
}

function LabelSprite({
  text,
  position,
}: {
  text: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "rgba(0,0,0,0)";
    ctx.fillRect(0, 0, 256, 64);
    ctx.font = "500 22px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#F2EFE6";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "#FF5C39";
    ctx.shadowBlur = 8;
    ctx.fillText(text.toUpperCase(), 128, 32);
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }, [text]);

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
    ref.current.rotation.z = clock.getElapsedTime() * 0.04;
  });
  return (
    <group ref={ref} rotation={[Math.PI / 2.4, 0, 0]}>
      <mesh>
        <torusGeometry args={[2.2, 0.006, 16, 120]} />
        <meshBasicMaterial color="#F2EFE6" transparent opacity={0.25} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.7, 0.004, 16, 120]} />
        <meshBasicMaterial color="#FF5C39" transparent opacity={0.35} />
      </mesh>
      <mesh>
        <torusGeometry args={[3.2, 0.003, 16, 120]} />
        <meshBasicMaterial color="#F2EFE6" transparent opacity={0.15} />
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
      color="#FF5C39"
      intensity={2.5}
      distance={12}
      decay={2}
      position={[0, 1, 3]}
    />
  );
}

function ParticleField() {
  return (
    <>
      <Sparkles count={100} scale={12} size={1.5} speed={0.3} opacity={0.6} color="#F2EFE6" />
      <Sparkles count={40} scale={8} size={2.5} speed={0.2} opacity={0.4} color="#FF5C39" />
    </>
  );
}

function SceneContents() {
  const cards: OrbitCardProps[] = [
    { radius: 2.2, speed: 0.5, offset: 0, tilt: 0.1, label: "designer" },
    { radius: 2.2, speed: 0.5, offset: (Math.PI * 2) / 3, tilt: -0.3, label: "engineer" },
    { radius: 2.2, speed: 0.5, offset: (Math.PI * 4) / 3, tilt: 0.2, label: "founder" },
    { radius: 3.0, speed: -0.32, offset: 0.4, tilt: 0.4, label: "writer" },
    { radius: 3.0, speed: -0.32, offset: 0.4 + Math.PI, tilt: -0.5, label: "artist" },
  ];

  return (
    <>
      <ambientLight intensity={0.18} />
      <directionalLight position={[5, 8, 5]} intensity={0.9} color="#F2EFE6" castShadow />
      <pointLight position={[-5, -3, -5]} intensity={1.0} color="#FF5C39" />
      <MouseLight />
      <Suspense fallback={null}>
        <FloatingIsland />
        <OrbitRings />
        {cards.map((c, i) => (
          <OrbitCard key={i} {...c} />
        ))}
        <ParticleField />
        <Stars radius={50} depth={50} count={1200} factor={3} saturation={0} fade speed={0.4} />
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
        autoRotateSpeed={0.35}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.8}
      />
    </Canvas>
  );
}
