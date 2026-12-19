"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";
import { SceneWrapper } from "./SceneWrapper";

const HUB_NODES: { name: string; pos: [number, number, number] }[] = [
  { name: "Delhi NCR", pos: [0, 0.08, -0.78] },
  { name: "Mumbai", pos: [-0.92, 0.08, 0.25] },
  { name: "Bengaluru", pos: [-0.28, 0.08, 1.05] },
  { name: "Pune", pos: [-0.68, 0.08, 0.5] },
  { name: "Kolkata", pos: [1.05, 0.08, -0.05] },
  { name: "Hyderabad", pos: [0.15, 0.08, 0.55] },
  { name: "Chennai", pos: [0.22, 0.08, 1.15] },
];

function ConstellationDisc({ activeCities }: { activeCities: string[] }) {
  const groupRef = useRef<THREE.Group>(null);

  const arcs = useMemo(() => {
    const origin = new THREE.Vector3(...HUB_NODES[0].pos);
    return HUB_NODES.slice(1).map((hub) => {
      const end = new THREE.Vector3(...hub.pos);
      const mid = origin.clone().lerp(end, 0.5);
      mid.y += 0.52 + origin.distanceTo(end) * 0.14;
      const curve = new THREE.QuadraticBezierCurve3(origin, mid, end);
      return {
        name: hub.name,
        geometry: new THREE.TubeGeometry(curve, 32, 0.015, 8, false),
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.16;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.52 + state.pointer.y * 0.12,
      0.06
    );
  });

  const isHighlighted = (name: string) =>
    activeCities.some((c) => c.toLowerCase().includes(name.toLowerCase().split(" ")[0]));

  return (
    <group ref={groupRef} rotation={[0.52, -0.25, 0]}>
      {/* Frosted glass orbital base disc */}
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[1.65, 1.72, 0.08, 64]} />
        <meshPhysicalMaterial
          color="#e9eff8"
          roughness={0.14}
          metalness={0.08}
          transmission={0.68}
          thickness={0.5}
          clearcoat={1}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <torusGeometry args={[1.66, 0.012, 12, 96]} />
        <meshStandardMaterial color="#426188" roughness={0.2} metalness={0.7} />
      </mesh>

      {/* Hub Pins */}
      {HUB_NODES.map((hub) => {
        const active = hub.name === "Delhi NCR" || isHighlighted(hub.name);
        return (
          <group key={hub.name} position={hub.pos}>
            <mesh position={[0, 0.12, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.24, 12]} />
              <meshStandardMaterial color={active ? "#2b7fff" : "#1b1b1b"} />
            </mesh>
            <mesh position={[0, 0.28, 0]}>
              <sphereGeometry args={[active ? 0.085 : 0.055, 20, 20]} />
              <meshStandardMaterial
                color={active ? "#2b7fff" : "#ffffff"}
                emissive={active ? "#2b7fff" : "#426188"}
                emissiveIntensity={active ? 0.9 : 0.15}
              />
            </mesh>
          </group>
        );
      })}

      {/* Curved optical arcs */}
      {arcs.map((arc) => {
        const active = isHighlighted(arc.name);
        return (
          <mesh key={arc.name} geometry={arc.geometry}>
            <meshStandardMaterial
              color={active ? "#2b7fff" : "#ffffff"}
              emissive={active ? "#2b7fff" : "#426188"}
              emissiveIntensity={active ? 0.65 : 0.1}
              transparent
              opacity={active ? 0.95 : 0.28}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export function GlassIndiaMap3D({ activeCities }: { activeCities: string[] }) {
  return (
    <SceneWrapper cameraPosition={[0, 1.8, 3.8]} fov={40} className="h-full w-full">
      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 7, 4]} intensity={1.8} color="#ffffff" />
      <directionalLight position={[-4, 2, -4]} intensity={0.9} color="#2b7fff" />
      <Environment preset="city" />
      <ConstellationDisc activeCities={activeCities} />
    </SceneWrapper>
  );
}
