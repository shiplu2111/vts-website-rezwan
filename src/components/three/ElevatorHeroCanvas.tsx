"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import type * as THREE from "three";

function ElevatorCabinAndShaft() {
  const cabinRef = useRef<THREE.Group>(null);
  const shaftRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (cabinRef.current) {
      // Smooth vertical elevator travel cycle
      cabinRef.current.position.y = Math.sin(t * 0.7) * 1.45;
    }
    if (shaftRef.current) {
      // Subtle pointer parallax
      shaftRef.current.rotation.y =
        0.45 + state.pointer.x * 0.18 + Math.sin(t * 0.25) * 0.08;
      shaftRef.current.rotation.x = state.pointer.y * 0.08;
    }
  });

  const floorLevels = [-1.8, -0.9, 0, 0.9, 1.8];

  return (
    <group ref={shaftRef}>
      {/* Outer Structural Steel Shaft Frame */}
      <mesh>
        <boxGeometry args={[2.1, 4.6, 2.1]} />
        <meshStandardMaterial color="#133a6b" wireframe opacity={0.45} transparent />
      </mesh>

      {/* Gold Guide Rails */}
      {[-0.95, 0.95].map((x) => (
        <mesh key={x} position={[x, 0, 0]}>
          <boxGeometry args={[0.04, 4.6, 0.04]} />
          <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.2} />
        </mesh>
      ))}

      {/* Floor Level Rings */}
      {floorLevels.map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[2.14, 0.025, 2.14]} />
          <meshStandardMaterial color="#d4af37" transparent opacity={0.3} />
        </mesh>
      ))}

      {/* Moving Glass & Gold Elevator Cabin */}
      <Float speed={1.2} rotationIntensity={0} floatIntensity={0.1}>
        <group ref={cabinRef}>
          {/* Glass Cabin Body */}
          <RoundedBox args={[1.35, 1.45, 1.35]} radius={0.08} smoothness={4}>
            <meshPhysicalMaterial
              color="#60a5fa"
              transparent
              opacity={0.35}
              roughness={0.1}
              metalness={0.2}
              transmission={0.5}
            />
          </RoundedBox>

          {/* Cabin Top & Bottom Gold Plates */}
          <mesh position={[0, 0.74, 0]}>
            <boxGeometry args={[1.4, 0.08, 1.4]} />
            <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.18} />
          </mesh>
          <mesh position={[0, -0.74, 0]}>
            <boxGeometry args={[1.4, 0.08, 1.4]} />
            <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.18} />
          </mesh>

          {/* Interior Warm Light Core */}
          <pointLight color="#f3d778" intensity={2.2} distance={3} />
        </group>
      </Float>
    </group>
  );
}

export default function ElevatorHeroCanvas() {
  return (
    <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[520px]">
      <Canvas
        camera={{ position: [0, 0.3, 6.2], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 8, 5]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[-4, -3, -4]} intensity={0.8} color="#d4af37" />
        <ElevatorCabinAndShaft />
      </Canvas>
    </div>
  );
}
