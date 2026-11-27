import { Float } from "@react-three/drei";

/** Minimal geometric accents framing the workstation cleanly without crossing the screens. */
export default function FloatingObjects({ palette, isMobile = false }) {
  if (isMobile) return null;

  return (
    <group>
      <Float speed={1.1} rotationIntensity={0.35} floatIntensity={0.45}>
        <mesh position={[-2.0, 1.15, -0.85]} castShadow>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial color={palette.accent} roughness={0.45} flatShading />
        </mesh>
      </Float>
      <Float speed={0.95} rotationIntensity={0.3} floatIntensity={0.4}>
        <mesh position={[2.0, 1.05, -0.9]} castShadow>
          <icosahedronGeometry args={[0.13, 0]} />
          <meshStandardMaterial color={palette.muted} roughness={0.5} flatShading />
        </mesh>
      </Float>
    </group>
  );
}
