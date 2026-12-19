"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";
import { SceneWrapper } from "./SceneWrapper";

function LiquidGlassRibbon() {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  const ribbonGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const segments = 120;
    for (let i = 0; i < segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      // Sculptural airy infinity loop echoing air.mp4 liquid glass ribbon
      const x = Math.sin(t) * 2.15 + Math.sin(2 * t) * 0.42;
      const y = Math.sin(2 * t) * 1.05 + Math.cos(3 * t) * 0.18;
      const z = Math.cos(t) * 0.72 + Math.cos(2 * t) * 0.35;
      points.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(points, true);
    return new THREE.TubeGeometry(curve, 180, 0.27, 32, true);
  }, []);

  const haloGeometry = useMemo(() => {
    return new THREE.TorusGeometry(2.55, 0.014, 16, 128);
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.28;
      const targetY = state.pointer.x * 0.42;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.045);
      groupRef.current.rotation.y += delta * 0.18;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        groupRef.current.rotation.y + targetY * 0.02,
        0.1
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.z -= delta * 0.12;
      innerRef.current.rotation.x = Math.PI / 2.6 + state.pointer.y * 0.2;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.22} floatIntensity={0.48}>
      <group ref={groupRef} scale={1.08}>
        <mesh geometry={ribbonGeometry}>
          <meshPhysicalMaterial
            color="#f5f8ff"
            roughness={0.07}
            metalness={0.05}
            transmission={0.86}
            thickness={1.45}
            ior={1.46}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={0.42}
            iridescenceIOR={1.3}
            transparent
            opacity={0.94}
          />
        </mesh>

        {/* Delicate atmospheric halo ring */}
        <mesh ref={innerRef} geometry={haloGeometry}>
          <meshStandardMaterial
            color="#ffffff"
            emissive="#426188"
            emissiveIntensity={0.35}
            roughness={0.2}
            metalness={0.8}
            transparent
            opacity={0.55}
          />
        </mesh>

        {/* Four subtle floating glass spheres representing the 4 Doors */}
        {[
          [-1.55, 0.95, 0.55],
          [1.65, -0.78, 0.45],
          [0.95, 1.15, -0.55],
          [-1.1, -1.05, -0.35],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <sphereGeometry args={[idx === 0 ? 0.14 : 0.1, 28, 28]} />
            <meshPhysicalMaterial
              color={idx === 0 ? "#ffffff" : "#d8e6f8"}
              roughness={0.06}
              metalness={0.12}
              transmission={0.78}
              thickness={0.7}
              ior={1.45}
              clearcoat={1}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export function GlassRibbonHero3D() {
  return (
    <SceneWrapper cameraPosition={[0, 0, 5.8]} fov={40} className="h-full w-full">
      <ambientLight intensity={1.05} color="#f5f7fb" />
      <directionalLight position={[6, 8, 6]} intensity={2.2} color="#fff6e6" />
      <directionalLight position={[-6, -4, 4]} intensity={1.1} color="#426188" />
      <directionalLight position={[0, 4, -5]} intensity={1.4} color="#ffffff" />
      <Environment preset="sunset" />
      <LiquidGlassRibbon />
    </SceneWrapper>
  );
}
