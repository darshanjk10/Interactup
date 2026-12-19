"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";
import { SceneWrapper } from "./SceneWrapper";

function WaveformBars({ bars, recording }: { bars: number[]; recording: boolean }) {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    meshRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const raw = bars[idx % bars.length] ?? 18;
      const targetScaleY = recording
        ? Math.max(0.28, (raw / 100) * 2.2)
        : 0.35 + Math.abs(Math.sin(t * 1.4 + idx * 0.32)) * 0.65;
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetScaleY, 0.14);
    });
  });

  const count = 24;
  return (
    <group position={[0, -0.1, 0]} rotation={[0.18, 0, 0]}>
      {Array.from({ length: count }).map((_, idx) => {
        const x = (idx - (count - 1) / 2) * 0.24;
        const isAccent = idx % 6 === 0;
        return (
          <mesh
            key={idx}
            ref={(el) => {
              meshRefs.current[idx] = el;
            }}
            position={[x, 0, 0]}
          >
            <boxGeometry args={[0.13, 1, 0.13]} />
            <meshPhysicalMaterial
              color={recording && isAccent ? "#2b7fff" : "#e8f0fa"}
              roughness={0.1}
              metalness={0.18}
              transmission={0.62}
              thickness={0.5}
              clearcoat={1}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export function GlassWaveform3D({ bars, recording }: { bars: number[]; recording: boolean }) {
  return (
    <SceneWrapper cameraPosition={[0, 0.2, 4.9]} fov={40} className="h-full w-full">
      <ambientLight intensity={1.0} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
      <directionalLight position={[-4, -2, 3]} intensity={0.9} color="#2b7fff" />
      <Environment preset="city" />
      <WaveformBars bars={bars} recording={recording} />
    </SceneWrapper>
  );
}
