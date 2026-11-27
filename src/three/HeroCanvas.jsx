import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import HeroScene from "./HeroScene.jsx";

/** Actual WebGL canvas — loaded as its own chunk so the hero text renders first. */
export default function HeroCanvas({ dark, isMobile, onHighFive, hiFiveTrigger, onReady }) {
  return (
    <Canvas
      dpr={[1, isMobile ? 1.25 : 1.75]}
      shadows
      style={{ background: "transparent" }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0.1, 1.12, isMobile ? 6.4 : 5.45], fov: isMobile ? 42 : 38 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.setClearAlpha(0);
        if (onReady) onReady();
      }}
    >
      <Suspense fallback={null}>
        <HeroScene
          dark={dark}
          isMobile={isMobile}
          onHighFive={onHighFive}
          hiFiveTrigger={hiFiveTrigger}
        />
      </Suspense>
    </Canvas>
  );
}
