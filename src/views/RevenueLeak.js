"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, Edges } from "@react-three/drei";
import * as THREE from "three";

function Funnel() {
  const geometry = useMemo(() => {
    const points = [
      new THREE.Vector2(0.22, -1.05),
      new THREE.Vector2(0.22, -0.45),
      new THREE.Vector2(0.30, -0.30),
      new THREE.Vector2(1.15, 0.95),
      new THREE.Vector2(1.15, 1.02),
      new THREE.Vector2(1.09, 1.02),
      new THREE.Vector2(1.09, 0.95),
      new THREE.Vector2(0.24, -0.30),
      new THREE.Vector2(0.16, -0.45),
      new THREE.Vector2(0.16, -1.05),
      new THREE.Vector2(0.22, -1.05),
    ];

    return new THREE.LatheGeometry(points, 96);
  }, []);

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.12}
      floatIntensity={0.25}
    >
      <group position={[0, 0.65, 0]}>
        <mesh geometry={geometry}>
          <meshPhysicalMaterial
            color="#c4b5fd"
            metalness={0.25}
            roughness={0.15}
            transparent
            opacity={0.3}
            clearcoat={1}
            side={THREE.DoubleSide}
            depthWrite={false}
            emissive="#8b5cf6"
            emissiveIntensity={0.2}
          />

          <Edges
            threshold={25}
            color="#ddd0ff"
          />
        </mesh>
        <mesh
          position={[0, 1.02, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[1.12, 0.018, 12, 96]} />
          <meshBasicMaterial color="#e9d5ff" />
        </mesh>
        <mesh
          position={[0, -1.05, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.19, 0.015, 12, 48]} />
          <meshBasicMaterial color="#e9d5ff" />
        </mesh>
      </group>
    </Float>
  );
}

function DollarSign({ index, total }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    if (!ref.current) return;

    const t = clock.getElapsedTime();

    const progress =
      (t * 0.32 + index / total) % 1;

    ref.current.position.set(
      Math.sin(progress * 4 + index * 2) *
        progress * 0.85,
      -0.48 - progress * 1.8,
      Math.cos(index * 2) * progress * 0.4
    );

    ref.current.rotation.y = t * 1.2 + index;
    ref.current.rotation.z =
      Math.sin(t + index) * 0.3;

    ref.current.material.opacity =
      Math.min(1, progress * 12, (1 - progress) * 3);
  });

  return (
    <Text
      ref={ref}
      fontSize={0.34}
      anchorX="center"
      anchorY="middle"
    >
      $
      <meshStandardMaterial
        color="#f5d0fe"
        emissive="#e9a8ff"
        emissiveIntensity={0.8}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </Text>
  );
}

function FeedbackParticle({ index }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    if (!ref.current) return;

    const progress =
      (clock.getElapsedTime() * 0.45 + index / 18) % 1;

    const radius = 0.9 * (1 - progress);
    const angle = index * 2.4 + progress * 3;

    ref.current.position.set(
      Math.cos(angle) * radius,
      2.35 - progress * 2.7,
      Math.sin(angle) * radius
    );

    ref.current.material.opacity =
      Math.sin(progress * Math.PI) * 0.85;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.025, 12, 12]} />
      <meshBasicMaterial
        color="#e9d5ff"
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

export default function RevenueLeak() {
  return (
    <div
      className="revenue-leak"
      role="img"
      aria-label="Customer feedback enters a translucent funnel while dollar signs leak out, representing lost revenue."
    >
      <Canvas
        camera={{
          position: [0, 0.8, 7],
          fov: 42,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
        }}
      >
        <ambientLight intensity={1.2} />

        <directionalLight
          position={[3, 5, 4]}
          color="#ddd6fe"
          intensity={2}
        />

        <pointLight
          position={[-3, 1, 2]}
          color="#ec4899"
          intensity={12}
        />

        <pointLight
          position={[3, -1, -2]}
          color="#818cf8"
          intensity={10}
        />

        <Funnel />

        {Array.from({ length: 18 }, (_, i) => (
          <FeedbackParticle key={i} index={i} />
        ))}

        {Array.from({ length: 6 }, (_, i) => (
          <DollarSign key={i} index={i} total={6} />
        ))}
      </Canvas>
    </div>
  );
}
