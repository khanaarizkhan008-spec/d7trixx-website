"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { D7trixxCharacter, ScrollState, AnimKey } from "./D7trixxCharacter";

interface Scene3DProps {
  scrollState: React.MutableRefObject<ScrollState>;
  forcedAnim?: AnimKey | null;
  className?: string;
}

export function Scene3D({ scrollState, forcedAnim, className = "" }: Scene3DProps) {
  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <Canvas
        shadows
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.12, 5.15], fov: 42, near: 0.1, far: 50 }}
        className="pointer-events-none"
      >
        <fog attach="fog" args={["#141312", 7.5, 16]} />

        {/* 3-Point Warm Editorial Studio Lighting */}
        <ambientLight intensity={0.35} />

        {/* Warm Gold Key Light */}
        <spotLight
          position={[3.8, 4.6, 4.2]}
          angle={0.5}
          penumbra={0.85}
          intensity={44}
          color="#F3EBE0"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0004}
        />

        {/* Antique Gold Rim Light */}
        <spotLight
          position={[-4.0, 3.0, -3.2]}
          angle={0.55}
          penumbra={0.9}
          intensity={36}
          color="#C9A468"
        />

        {/* Subtle Cool Edge Separation */}
        <pointLight
          position={[0.0, 2.2, -3.5]}
          intensity={14}
          distance={9}
          color="#DCE6F2"
        />

        {/* Subtle Warm Floor Bounce */}
        <pointLight
          position={[0.3, -1.3, 1.8]}
          intensity={4.5}
          distance={5}
          color="#C9A468"
        />

        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={2.6}
              color="#F3EBE0"
              scale={[6, 3, 1]}
              position={[3, 4, 2]}
            />
            <Lightformer
              form="rect"
              intensity={2.0}
              color="#C9A468"
              scale={[5, 4, 1]}
              position={[-4, 2, -2]}
            />
            <Lightformer
              form="ring"
              intensity={1.4}
              color="#F3EBE0"
              scale={4}
              position={[0, -3, 1]}
              rotation={[Math.PI / 2, 0, 0]}
            />
          </group>
        </Environment>

        <Suspense fallback={null}>
          <D7trixxCharacter scrollState={scrollState} forcedAnim={forcedAnim} />
        </Suspense>

        <ContactShadows
          position={[0, -1.06, 0]}
          opacity={0.72}
          scale={9}
          blur={2.4}
          far={4}
          resolution={512}
          color="#0a0705"
        />
      </Canvas>
    </div>
  );
}
