"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function CoffeeCup() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.elapsedTime * 0.2;
      group.current.position.y = Math.sin(clock.elapsedTime * 0.5) * 0.05;
    }
  });

  return (
    <group ref={group}>
      {/* Cup body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.7, 0.55, 1.2, 32, 1, true]} />
        <meshStandardMaterial color="#F5F0E8" metalness={0.1} roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      {/* Cup bottom */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.55, 32]} />
        <meshStandardMaterial color="#F5F0E8" />
      </mesh>
      {/* Coffee surface */}
      <mesh position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.65, 32]} />
        <meshStandardMaterial color="#3E2723" metalness={0.3} roughness={0.4} />
      </mesh>
      {/* Handle */}
      <mesh position={[0.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.25, 0.05, 12, 24, Math.PI]} />
        <meshStandardMaterial color="#F5F0E8" metalness={0.1} roughness={0.8} />
      </mesh>
      {/* Saucer */}
      <mesh position={[0, -0.7, 0]}>
        <cylinderGeometry args={[1, 1, 0.06, 32]} />
        <meshStandardMaterial color="#F5F0E8" metalness={0.1} roughness={0.7} />
      </mesh>
      {/* Steam particles */}
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[(Math.random() - 0.5) * 0.3, 0.6 + i * 0.25, (Math.random() - 0.5) * 0.3]}>
          <sphereGeometry args={[0.04 + Math.random() * 0.03, 8, 8]} />
          <meshStandardMaterial color="#D4A574" transparent opacity={0.3 - i * 0.05} />
        </mesh>
      ))}
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-screen">
      <Canvas camera={{ position: [0, 0.5, 3.5], fov: 45 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 5, 3]} intensity={1} color="#FFF8E7" />
        <pointLight position={[-2, 2, 2]} intensity={0.6} color="#D4A574" />
        <CoffeeCup />
      </Canvas>
    </div>
  );
}
