"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";
import { SceneWrapper } from "./SceneWrapper";
import { AudienceId } from "@/types/interactup";

/**
 * Contextual 3D stage visual directly tied to each InteractUp pathway:
 * - students: concentric acoustic voice-resonance waves (fluency & stage presence)
 * - colleges: orbital 45+ campus chapter graph connected to a central hub
 * - corporates: precision audit lattice matrix (mystery, stock & fixed-asset audits)
 * - builders: ascending blueprint trajectory helix (idea to live execution)
 */
function DoorSculpture({ activeDoor }: { activeDoor: AudienceId }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.28;
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      state.pointer.y * 0.22,
      0.06
    );
    ref.current.rotation.z = THREE.MathUtils.lerp(
      ref.current.rotation.z,
      -state.pointer.x * 0.1,
      0.05
    );
  });

  return (
    <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.28}>
      <group ref={ref}>
        {activeDoor === "students" && (
          <group>
            {/* Central voice core */}
            <mesh>
              <sphereGeometry args={[0.28, 36, 36]} />
              <meshPhysicalMaterial
                color="#2b7fff"
                emissive="#2b7fff"
                emissiveIntensity={0.45}
                roughness={0.08}
                metalness={0.15}
                clearcoat={1}
              />
            </mesh>
            {/* Expanding concentric vocal resonance rings */}
            {[0.68, 1.04, 1.42, 1.8].map((r, i) => (
              <mesh key={r} rotation={[Math.PI / 2 - i * 0.18, i * 0.35, 0]}>
                <torusGeometry args={[r, 0.022 + (3 - i) * 0.008, 24, 96]} />
                <meshPhysicalMaterial
                  color={i === 0 ? "#8dc0ff" : "#ffffff"}
                  roughness={0.12}
                  metalness={0.25}
                  transmission={0.74}
                  thickness={0.7}
                  clearcoat={1}
                  transparent
                  opacity={0.92 - i * 0.14}
                />
              </mesh>
            ))}
          </group>
        )}

        {activeDoor === "colleges" && (
          <group>
            {/* Central national hub */}
            <mesh>
              <sphereGeometry args={[0.3, 32, 32]} />
              <meshPhysicalMaterial
                color="#ffffff"
                roughness={0.08}
                metalness={0.18}
                transmission={0.8}
                thickness={0.9}
                clearcoat={1}
              />
            </mesh>
            {/* Orbital campus network ring */}
            <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
              <torusGeometry args={[1.45, 0.014, 16, 96]} />
              <meshStandardMaterial color="#8dc0ff" transparent opacity={0.45} />
            </mesh>
            {/* 8 regional campus chapter nodes with glowing connectors */}
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              const y = Math.sin(angle * 2) * 0.55;
              const x = Math.cos(angle) * 1.42;
              const z = Math.sin(angle) * 1.42;
              const len = Math.sqrt(x * x + y * y + z * z);
              const dir = new THREE.Vector3(x, y, z).normalize();
              const quat = new THREE.Quaternion().setFromUnitVectors(
                new THREE.Vector3(0, 1, 0),
                dir
              );
              return (
                <group key={i}>
                  <mesh position={[x, y, z]}>
                    <sphereGeometry args={[i % 2 === 0 ? 0.14 : 0.1, 24, 24]} />
                    <meshPhysicalMaterial
                      color={i % 3 === 0 ? "#2b7fff" : "#f5f5f5"}
                      emissive={i % 3 === 0 ? "#2b7fff" : "#000000"}
                      emissiveIntensity={0.4}
                      roughness={0.1}
                      metalness={0.2}
                      clearcoat={1}
                    />
                  </mesh>
                  <mesh position={[x / 2, y / 2, z / 2]} quaternion={quat}>
                    <cylinderGeometry args={[0.01, 0.01, len, 8]} />
                    <meshStandardMaterial color="#ffffff" transparent opacity={0.35} />
                  </mesh>
                </group>
              );
            })}
          </group>
        )}

        {activeDoor === "corporates" && (
          <group rotation={[0.25, 0.4, 0]}>
            {/* Precision 3D audit lattice */}
            {[-0.72, 0, 0.72].map((x) =>
              [-0.72, 0, 0.72].map((y) => (
                <mesh key={`${x}-${y}`} position={[x, y, 0]}>
                  <boxGeometry args={[0.26, 0.26, 0.26]} />
                  <meshPhysicalMaterial
                    color={x === 0 && y === 0 ? "#2b7fff" : "#dce7f7"}
                    emissive={x === 0 && y === 0 ? "#2b7fff" : "#000000"}
                    emissiveIntensity={0.45}
                    roughness={0.12}
                    metalness={0.25}
                    transmission={0.68}
                    thickness={0.7}
                    clearcoat={1}
                  />
                </mesh>
              ))
            )}
            <mesh>
              <boxGeometry args={[2.1, 2.1, 0.9]} />
              <meshBasicMaterial color="#6da6ff" wireframe transparent opacity={0.28} />
            </mesh>
          </group>
        )}

        {activeDoor === "builders" && (
          <group>
            {/* Ascending dual-strand blueprint trajectory helix */}
            {Array.from({ length: 12 }).map((_, i) => {
              const t = (i / 11) * Math.PI * 2.2;
              const y = (i - 5.5) * 0.24;
              const x1 = Math.cos(t) * 0.85;
              const z1 = Math.sin(t) * 0.85;
              return (
                <group key={i}>
                  <mesh position={[x1, y, z1]}>
                    <sphereGeometry args={[0.1, 20, 20]} />
                    <meshPhysicalMaterial
                      color={i > 8 ? "#2b7fff" : "#f5f5f5"}
                      emissive={i > 8 ? "#2b7fff" : "#000000"}
                      emissiveIntensity={0.5}
                      roughness={0.08}
                      metalness={0.2}
                      clearcoat={1}
                    />
                  </mesh>
                  <mesh position={[-x1, y, -z1]}>
                    <sphereGeometry args={[0.075, 20, 20]} />
                    <meshPhysicalMaterial
                      color="#9ec5ff"
                      roughness={0.1}
                      metalness={0.18}
                      transmission={0.72}
                      thickness={0.6}
                    />
                  </mesh>
                  <mesh position={[0, y, 0]} rotation={[0, -t, Math.PI / 2]}>
                    <cylinderGeometry args={[0.012, 0.012, 1.7, 8]} />
                    <meshStandardMaterial color="#ffffff" transparent opacity={0.32} />
                  </mesh>
                </group>
              );
            })}
          </group>
        )}
      </group>
    </Float>
  );
}

export function FourDoorsGlass3D({ activeDoor }: { activeDoor: AudienceId }) {
  return (
    <SceneWrapper cameraPosition={[0, 0.15, 4.9]} fov={40} className="h-full w-full">
      <ambientLight intensity={1.05} color="#f5f5f5" />
      <directionalLight position={[5, 6, 5]} intensity={2.0} color="#ffffff" />
      <directionalLight position={[-5, -3, 3]} intensity={1.1} color="#426188" />
      <Environment preset="city" />
      <DoorSculpture activeDoor={activeDoor} />
    </SceneWrapper>
  );
}
