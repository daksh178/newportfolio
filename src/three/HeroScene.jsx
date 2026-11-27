import { ContactShadows } from "@react-three/drei";
import DeveloperWorkstation from "./DeveloperWorkstation.jsx";
import FloatingObjects from "./FloatingObjects.jsx";

const PALETTE = {
  light: {
    ink: "#242521",
    muted: "#77736B",
    line: "#D9D2C6",
    accent: "#C47752",
    surface: "#FBF9F4",
  },
  dark: {
    ink: "#F1ECE2",
    muted: "#A7A29A",
    line: "#3C3D36",
    accent: "#D98C66",
    surface: "#30312C",
  },
};

/** Scene graph — rendered inside the Canvas provided by SceneLoader. */
export default function HeroScene({
  dark = false,
  isMobile = false,
  onHighFive,
  hiFiveTrigger = 0,
}) {
  const palette = dark ? PALETTE.dark : PALETTE.light;

  return (
    <group>
      {/* Clean warm studio lighting for the workstation */}
      <ambientLight intensity={dark ? 0.72 : 0.95} />
      <hemisphereLight
        args={[dark ? "#F1ECE2" : "#FFF8EE", dark ? "#242521" : "#D9D2C6", dark ? 0.55 : 0.7]}
      />
      <directionalLight
        position={[4.5, 6.2, 4.8]}
        intensity={dark ? 1.25 : 1.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      {/* Warm monitor/lamp glow fill */}
      <pointLight position={[-1.5, 0.8, 1.5]} intensity={dark ? 0.6 : 0.45} color="#D98C66" distance={10} />
      <pointLight
        position={[3.5, 2.5, -2.5]}
        intensity={dark ? 0.45 : 0.3}
        color={dark ? "#E8B090" : "#C9B393"}
        distance={12}
      />

      <DeveloperWorkstation
        dark={dark}
        isMobile={isMobile}
        onHighFive={onHighFive}
        hiFiveTrigger={hiFiveTrigger}
      />
      <FloatingObjects palette={palette} isMobile={isMobile} />

      {/* Grounding contact shadow beneath desk & swivel chair */}
      <ContactShadows
        position={[0, -1.16, 0.1]}
        opacity={dark ? 0.5 : 0.3}
        scale={7.2}
        blur={2.4}
        far={2.6}
        color={dark ? "#000000" : "#242521"}
      />
    </group>
  );
}
