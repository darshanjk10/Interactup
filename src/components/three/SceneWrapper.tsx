"use client";

import React, { Component, ErrorInfo, ReactNode, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully degrade to fallback surface
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface SceneWrapperProps {
  children: ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  fallback?: ReactNode;
}

export function SceneWrapper({
  children,
  className = "h-full w-full",
  cameraPosition = [0, 0, 5.5],
  fov = 42,
  fallback,
}: SceneWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const defaultFallback = fallback ?? (
    <div className="flex h-full w-full items-center justify-center rounded-[11px] border border-white/20 bg-white/5">
      <div className="h-32 w-32 rounded-full border border-white/40 bg-gradient-to-tr from-[#426188]/40 via-white/30 to-transparent blur-[1px]" />
    </div>
  );

  if (!webglOk) return <div className={className}>{defaultFallback}</div>;

  return (
    <div ref={containerRef} className={className}>
      <WebGLErrorBoundary fallback={defaultFallback}>
        <Canvas
          dpr={[1, 1.5]}
          frameloop={inView ? "always" : "never"}
          camera={{ position: cameraPosition, fov }}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          style={{ background: "transparent" }}
        >
          {children}
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
