import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const FLOOR_Y = -1.1;
const DESK_TOP_Y = -0.22;

const THIGH_LEN = 0.34;
const SHIN_LEN = 0.53;
const SOLE_OFFSET = 0.076;

const INTRO_WAVE_HOLD = 2.1; // seconds standing & waving on first load
const INTRO_SIT_DUR = 1.25;  // seconds walking/turning & sitting into chair

const SKIN = "#E0A882";
const SKIN_SHADOW = "#C98D68";
const HAIR = "#211F1D";

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Draws realistic syntax-highlighted React/TypeScript code onto a monitor canvas. */
function createCodeScreenTexture(variant = "left", accentHex = "#D98C66") {
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 440;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#181917";
  ctx.fillRect(0, 0, 720, 440);

  ctx.fillStyle = "#222320";
  ctx.fillRect(0, 0, 720, 34);
  ["#D98C66", "#E0B96B", "#7FA88C"].forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(22 + i * 18, 17, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  ctx.fillStyle = "#2B2C28";
  ctx.fillRect(88, 5, 165, 29);
  ctx.fillStyle = "#E8E2D7";
  ctx.font = "500 12px monospace";
  ctx.fillText(variant === "left" ? "TradingDesk.tsx" : "HeroScene.jsx", 104, 23);

  ctx.fillStyle = "#1E1F1C";
  ctx.fillRect(0, 34, 48, 406);

  const codeColors =
    variant === "left"
      ? ["#D18AD8", accentHex, "#8AC4D0", "#E8E2D7", "#B8A5E3", "#9CC29B"]
      : ["#8AC4D0", accentHex, "#E8E2D7", "#D18AD8", "#E5C07B", "#9CC29B"];

  for (let row = 0; row < 20; row += 1) {
    const y = 52 + row * 18.5;
    ctx.fillStyle = "#52504A";
    ctx.font = "11px monospace";
    ctx.fillText(String(row + 1).padStart(2, " "), 14, y + 8);

    const indent = ((row * 3 + (variant === "left" ? 1 : 2)) % 4) * 20;
    let x = 66 + indent;
    const tokenCount = 2 + ((row * 7 + (variant === "left" ? 3 : 5)) % 5);

    for (let t = 0; t < tokenCount; t += 1) {
      const w = 26 + (((row + 2) * (t + 3) * 19) % 88);
      if (x + w > 685) break;
      ctx.fillStyle = codeColors[(row + t * 2) % codeColors.length];
      ctx.globalAlpha = t === 0 ? 0.92 : 0.78;
      ctx.fillRect(x, y, w, 7.5);
      x += w + 10;
    }
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = "#1E1F1C";
  ctx.fillRect(660, 34, 60, 406);
  for (let m = 0; m < 34; m += 1) {
    ctx.fillStyle = m % 4 === 0 ? accentHex : "#4B4A44";
    ctx.globalAlpha = 0.55;
    ctx.fillRect(668, 46 + m * 10, 18 + ((m * 13) % 24), 4);
  }
  ctx.globalAlpha = 1;

  const grad = ctx.createLinearGradient(0, 0, 720, 440);
  grad.addColorStop(0, "rgba(217, 140, 102, 0.06)");
  grad.addColorStop(1, "rgba(138, 196, 208, 0.05)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 720, 440);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Single widescreen monitor with stand and glowing code display. */
function Monitor({ position, rotation, texture, frameColor, trimColor, pulseOffset = 0 }) {
  const cursorRef = useRef();

  useFrame((state) => {
    if (!cursorRef.current) return;
    const t = state.clock.elapsedTime + pulseOffset;
    const step = Math.floor(t * 1.4) % 8;
    cursorRef.current.position.y = 0.59 + 0.16 - step * 0.055;
    cursorRef.current.material.opacity = 0.22 + Math.abs(Math.sin(t * 4)) * 0.25;
  });

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[0.56, 0.028, 0.34]} radius={0.012} smoothness={3} position={[0, 0.014, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={frameColor} roughness={0.45} metalness={0.15} />
      </RoundedBox>
      <RoundedBox args={[0.13, 0.28, 0.07]} radius={0.02} smoothness={3} position={[0, 0.16, -0.07]} castShadow>
        <meshStandardMaterial color={trimColor} roughness={0.45} metalness={0.25} />
      </RoundedBox>
      <RoundedBox args={[1.48, 0.9, 0.06]} radius={0.028} smoothness={4} position={[0, 0.59, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={frameColor} roughness={0.48} metalness={0.12} />
      </RoundedBox>
      <mesh position={[0, 0.59, 0.031]}>
        <planeGeometry args={[1.4, 0.82]} />
        <meshBasicMaterial color="#141513" />
      </mesh>
      <mesh position={[0, 0.59, 0.033]}>
        <planeGeometry args={[1.36, 0.78]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh ref={cursorRef} position={[-0.08, 0.62, 0.035]}>
        <planeGeometry args={[0.92, 0.03]} />
        <meshBasicMaterial color="#D98C66" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

/** Mechanical keyboard + mouse + spare headphones + lamp + pen cup + mug on desk. */
function DeskProps({ palette }) {
  const steamRef1 = useRef();
  const steamRef2 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (steamRef1.current && steamRef2.current) {
      const p1 = (t * 0.5) % 1;
      const p2 = (t * 0.5 + 0.5) % 1;
      steamRef1.current.position.y = 0.2 + p1 * 0.16;
      steamRef1.current.scale.setScalar(0.55 + Math.sin(p1 * Math.PI) * 0.55);
      steamRef2.current.position.y = 0.2 + p2 * 0.16;
      steamRef2.current.scale.setScalar(0.55 + Math.sin(p2 * Math.PI) * 0.55);
    }
  });

  return (
    <group position={[0, DESK_TOP_Y, 0]}>
      {/* Mechanical Keyboard */}
      <group position={[0.02, 0.018, 0.32]} rotation={[0.06, 0, 0]}>
        <RoundedBox args={[0.64, 0.032, 0.23]} radius={0.012} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color={palette.shell} roughness={0.5} />
        </RoundedBox>
        {[-0.065, -0.02, 0.025, 0.07].map((zOff, idx) => (
          <RoundedBox
            key={idx}
            args={[0.57, 0.018, 0.032]}
            radius={0.005}
            smoothness={2}
            position={[0, 0.02, zOff]}
            castShadow
          >
            <meshStandardMaterial
              color={idx === 3 ? palette.accent : palette.keycap}
              roughness={0.55}
            />
          </RoundedBox>
        ))}
      </group>

      {/* Ergonomic Mouse */}
      <group position={[0.52, 0.022, 0.33]} rotation={[0, -0.08, 0]}>
        <mesh scale={[0.85, 0.55, 1.35]} castShadow>
          <sphereGeometry args={[0.062, 18, 18]} />
          <meshStandardMaterial color={palette.shell} roughness={0.42} />
        </mesh>
        <mesh position={[0, 0.022, -0.025]}>
          <boxGeometry args={[0.01, 0.012, 0.022]} />
          <meshStandardMaterial color={palette.accent} roughness={0.4} />
        </mesh>
      </group>

      {/* Spare Headphones resting on front-left of desk */}
      <group position={[-1.08, 0.04, 0.34]} rotation={[Math.PI / 2 - 0.12, 0.1, -0.52]}>
        <mesh>
          <torusGeometry args={[0.135, 0.018, 12, 28, Math.PI]} />
          <meshStandardMaterial color={palette.shell} roughness={0.48} />
        </mesh>
        <mesh position={[-0.135, -0.02, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <cylinderGeometry args={[0.062, 0.062, 0.048, 20]} />
          <meshStandardMaterial color={palette.trim} roughness={0.6} />
        </mesh>
        <mesh position={[0.135, -0.02, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <cylinderGeometry args={[0.062, 0.062, 0.048, 20]} />
          <meshStandardMaterial color={palette.trim} roughness={0.6} />
        </mesh>
      </group>

      {/* Pen cup with pencils */}
      <group position={[-0.12, 0, -0.26]}>
        <mesh position={[0, 0.075, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.05, 0.15, 20]} />
          <meshStandardMaterial color={palette.shell} roughness={0.55} />
        </mesh>
        {[
          { pos: [-0.018, 0.15, 0.01], rot: [0.12, 0, 0.14], color: palette.accent },
          { pos: [0.015, 0.16, -0.01], rot: [-0.08, 0, -0.15], color: palette.trim },
          { pos: [0.002, 0.155, 0.015], rot: [0.18, 0, -0.04], color: palette.keycap },
        ].map((pen, i) => (
          <mesh key={i} position={pen.pos} rotation={pen.rot} castShadow>
            <cylinderGeometry args={[0.007, 0.007, 0.16, 8]} />
            <meshStandardMaterial color={pen.color} roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* Articulated Desk Lamp */}
      <group position={[0.05, 0, -0.34]}>
        <mesh position={[0, 0.015, 0]} castShadow>
          <cylinderGeometry args={[0.075, 0.085, 0.03, 20]} />
          <meshStandardMaterial color={palette.shell} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.15, -0.02]} rotation={[-0.16, 0, 0]} castShadow>
          <capsuleGeometry args={[0.012, 0.24, 6, 12]} />
          <meshStandardMaterial color={palette.trim} roughness={0.4} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.3, 0.04]} rotation={[0.75, 0, 0]} castShadow>
          <capsuleGeometry args={[0.011, 0.18, 6, 12]} />
          <meshStandardMaterial color={palette.trim} roughness={0.4} metalness={0.25} />
        </mesh>
        <group position={[0, 0.35, 0.12]} rotation={[0.55, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.032, 0.068, 0.085, 20]} />
            <meshStandardMaterial color={palette.accent} roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.035, 0]}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshBasicMaterial color="#FFF1D6" />
          </mesh>
        </group>
      </group>

      {/* Coffee Mug */}
      <group position={[0.92, 0, 0.16]}>
        <mesh position={[0, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.062, 0.055, 0.14, 20]} />
          <meshStandardMaterial color={palette.shell} roughness={0.32} />
        </mesh>
        <mesh position={[0, 0.07, 0]}>
          <cylinderGeometry args={[0.064, 0.06, 0.045, 20, 1, true]} />
          <meshStandardMaterial color={palette.accent} roughness={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.06, 0.07, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <torusGeometry args={[0.034, 0.01, 8, 16, Math.PI]} />
          <meshStandardMaterial color={palette.shell} roughness={0.32} />
        </mesh>
        <mesh ref={steamRef1} position={[-0.01, 0.2, 0]}>
          <sphereGeometry args={[0.018, 10, 10]} />
          <meshBasicMaterial color="#F5F1EA" transparent opacity={0.45} />
        </mesh>
        <mesh ref={steamRef2} position={[0.015, 0.24, 0]}>
          <sphereGeometry args={[0.015, 10, 10]} />
          <meshBasicMaterial color="#F5F1EA" transparent opacity={0.35} />
        </mesh>
      </group>
    </group>
  );
}

/** 5-spoke ergonomic swivel office chair (origin at floor level y = 0). */
function OfficeChair({ palette, chairRef }) {
  const spokes = useMemo(() => [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5), []);

  return (
    <group>
      {/* 5-wheel caster star base */}
      <group position={[0, 0.04, 0]}>
        <mesh position={[0, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.065, 0.06, 16]} />
          <meshStandardMaterial color={palette.trim} roughness={0.4} metalness={0.25} />
        </mesh>
        {spokes.map((angle, idx) => (
          <group key={idx} rotation={[0, angle, 0]}>
            <mesh position={[0.17, 0.045, 0]} rotation={[0, 0, -0.22]} castShadow>
              <boxGeometry args={[0.32, 0.036, 0.045]} />
              <meshStandardMaterial color={palette.shell} roughness={0.48} />
            </mesh>
            <mesh position={[0.32, -0.004, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.036, 0.036, 0.034, 14]} />
              <meshStandardMaterial color={palette.trim} roughness={0.65} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Pneumatic center stem */}
      <mesh position={[0, 0.32, 0]} castShadow>
        <cylinderGeometry args={[0.036, 0.042, 0.42, 16]} />
        <meshStandardMaterial color={palette.trim} roughness={0.38} metalness={0.35} />
      </mesh>

      {/* Swiveling seat + backrest */}
      <group ref={chairRef}>
        <RoundedBox args={[0.58, 0.09, 0.54]} radius={0.04} smoothness={4} position={[0, 0.54, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={palette.shell} roughness={0.58} />
        </RoundedBox>
        <RoundedBox args={[0.52, 0.04, 0.48]} radius={0.02} smoothness={3} position={[0, 0.495, 0]}>
          <meshStandardMaterial color={palette.trim} roughness={0.6} />
        </RoundedBox>

        <mesh position={[0, 0.58, 0.24]} rotation={[0.28, 0, 0]} castShadow>
          <boxGeometry args={[0.09, 0.22, 0.04]} />
          <meshStandardMaterial color={palette.trim} roughness={0.45} />
        </mesh>
        <RoundedBox
          args={[0.52, 0.72, 0.085]}
          radius={0.042}
          smoothness={4}
          position={[0, 0.94, 0.26]}
          rotation={[0.08, 0, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={palette.shell} roughness={0.56} />
        </RoundedBox>
        <RoundedBox
          args={[0.42, 0.56, 0.03]}
          radius={0.015}
          smoothness={3}
          position={[0, 0.95, 0.225]}
          rotation={[0.08, 0, 0]}
        >
          <meshStandardMaterial color={palette.chairPad} roughness={0.68} />
        </RoundedBox>

        {[-0.31, 0.31].map((xPos, i) => (
          <group key={i} position={[xPos, 0.6, 0.02]}>
            <mesh position={[0, 0.06, 0.06]} castShadow>
              <boxGeometry args={[0.036, 0.18, 0.045]} />
              <meshStandardMaterial color={palette.trim} roughness={0.45} />
            </mesh>
            <RoundedBox args={[0.07, 0.038, 0.34]} radius={0.016} smoothness={3} position={[0, 0.155, -0.02]} castShadow>
              <meshStandardMaterial color={palette.shell} roughness={0.5} />
            </RoundedBox>
          </group>
        ))}
      </group>
    </group>
  );
}

/** Burst of sparks emitted above the waving hand. */
function WaveSparks({ burstRef, accent }) {
  const sparks = useMemo(
    () => [
      { dir: [0.45, 0.65, 0.25], color: accent },
      { dir: [-0.35, 0.72, 0.3], color: "#F5F1EA" },
      { dir: [0.58, 0.25, 0.2], color: "#E5B26B" },
      { dir: [0.15, 0.8, -0.1], color: accent },
      { dir: [-0.2, 0.55, 0.5], color: "#F5F1EA" },
      { dir: [0.4, -0.1, 0.45], color: "#E5B26B" },
    ],
    [accent]
  );

  const refs = useRef([]);

  useFrame(() => {
    const p = burstRef.current;
    sparks.forEach((s, i) => {
      const m = refs.current[i];
      if (!m) return;
      if (p <= 0.001) {
        m.visible = false;
        return;
      }
      m.visible = true;
      const t = 1 - p;
      const ease = 1 - Math.pow(1 - t, 3);
      m.position.set(s.dir[0] * ease, s.dir[1] * ease - t * t * 0.2, s.dir[2] * ease);
      m.scale.setScalar(Math.max(0.001, Math.sin(t * Math.PI)));
      m.rotation.x += 0.12;
      m.rotation.y += 0.14;
    });
  });

  return (
    <group position={[0.45, 0.82, 0.05]}>
      {sparks.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          visible={false}
        >
          <octahedronGeometry args={[0.04, 0]} />
          <meshStandardMaterial color={s.color} emissive={s.color} emissiveIntensity={0.4} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Full 3D Developer Workstation:
 * - On initial load: Daksh stands beside the chair facing the visitor and waves "Hi!",
 *   then smoothly sits down into the swivel chair and begins coding on dual monitors.
 * - Clicking Daksh or the greeting button swivels the chair toward the visitor for another wave!
 */
export default function DeveloperWorkstation({
  dark = false,
  isMobile = false,
  onHighFive,
  hiFiveTrigger = 0,
}) {
  const rootRef = useRef();
  const chairRef = useRef();
  const devRef = useRef();
  const bodyHipsRef = useRef();
  const leftHipRef = useRef();
  const leftKneeRef = useRef();
  const rightHipRef = useRef();
  const rightKneeRef = useRef();
  const torsoRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const rightForearmRef = useRef();

  const [hovered, setHovered] = useState(false);
  const introElapsed = useRef(0);
  const waveProgress = useRef(0);
  const lastTrigger = useRef(hiFiveTrigger);
  const { pointer } = useThree();

  const palette = useMemo(
    () =>
      dark
        ? {
            desk: "#353630",
            deskAlt: "#2B2C27",
            shell: "#42433C",
            chairPad: "#33342F",
            trim: "#20211D",
            keycap: "#292A25",
            hoodie: "#D98C66",
            hoodieDark: "#B86B47",
            pants: "#232420",
            accent: "#D98C66",
            cream: "#F1ECE2",
          }
        : {
            desk: "#EDE8DF",
            deskAlt: "#DFD8CC",
            shell: "#F7F4EE",
            chairPad: "#E5DFD3",
            trim: "#2E2F2A",
            keycap: "#CFC7B8",
            hoodie: "#C47752",
            hoodieDark: "#A65F3E",
            pants: "#2C2E29",
            accent: "#C47752",
            cream: "#F5F1EA",
          },
    [dark]
  );

  const leftScreenTex = useMemo(
    () => createCodeScreenTexture("left", palette.accent),
    [palette.accent]
  );
  const rightScreenTex = useMemo(
    () => createCodeScreenTexture("right", palette.accent),
    [palette.accent]
  );

  useEffect(() => {
    return () => {
      leftScreenTex.dispose();
      rightScreenTex.dispose();
    };
  }, [leftScreenTex, rightScreenTex]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  const triggerGreeting = (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    // Skip re-triggering during the initial stand-up intro
    if (introElapsed.current >= INTRO_WAVE_HOLD + INTRO_SIT_DUR) {
      waveProgress.current = 1;
    }
    if (onHighFive) onHighFive();
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    introElapsed.current += dt;

    // External trigger from the "Say Hi" pill
    if (hiFiveTrigger !== lastTrigger.current) {
      lastTrigger.current = hiFiveTrigger;
      if (introElapsed.current >= INTRO_WAVE_HOLD + INTRO_SIT_DUR) {
        waveProgress.current = 1;
      }
    }

    if (waveProgress.current > 0) {
      waveProgress.current = Math.max(0, waveProgress.current - dt * 0.48);
    }

    // Intro choreography:
    //   0 -> INTRO_WAVE_HOLD: stand beside chair & wave hello
    //   INTRO_WAVE_HOLD -> +INTRO_SIT_DUR: step back, bend knees, sit down into chair
    const sitBlend = smoothstep(
      INTRO_WAVE_HOLD,
      INTRO_WAVE_HOLD + INTRO_SIT_DUR,
      introElapsed.current
    );
    const introWaving = introElapsed.current < INTRO_WAVE_HOLD + 0.35;

    const wp = waveProgress.current;
    const clickWaveWeight = wp > 0 ? Math.sin(Math.min(1, (1 - wp) * 1.15) * Math.PI) : 0;
    const isClickWaving = clickWaveWeight > 0.12;
    const isWaving = introWaving || isClickWaving;

    // 1. Whole workstation subtle cursor parallax
    if (rootRef.current) {
      const baseRotY = -0.62;
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        baseRotY + pointer.x * 0.18,
        3.5,
        dt
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        -pointer.y * 0.05,
        3.5,
        dt
      );
    }

    // 2. Chair swivel: angled slightly open during intro, or swivels toward visitor on click
    const chairTargetRot =
      sitBlend < 1
        ? (1 - sitBlend) * -0.7
        : -clickWaveWeight * 1.35;

    if (chairRef.current) {
      chairRef.current.rotation.y = THREE.MathUtils.damp(
        chairRef.current.rotation.y,
        chairTargetRot,
        6.5,
        dt
      );
    }

    // 3. Developer placement & orientation (standing beside chair -> seated in chair)
    if (devRef.current) {
      const standX = 0.62;
      const standZ = 0.28;
      const standRotY = -2.32; // faces visitor (+X, +Z)

      const targetX = (1 - sitBlend) * standX;
      const targetZ = (1 - sitBlend) * standZ;
      const targetRotY =
        sitBlend < 1
          ? (1 - sitBlend) * standRotY
          : -clickWaveWeight * 1.35;

      devRef.current.position.set(targetX, 0, targetZ);
      devRef.current.rotation.y =
        sitBlend < 1
          ? targetRotY
          : THREE.MathUtils.damp(devRef.current.rotation.y, targetRotY, 6.5, dt);
    }

    // 4. Articulated legs & hip elevation (sneakers remain flush on floor y = 0)
    const thighAngle = sitBlend * 1.5;
    const kneeAngle = -thighAngle;
    const hipY = THIGH_LEN * Math.cos(thighAngle) + SHIN_LEN + SOLE_OFFSET;

    if (bodyHipsRef.current) {
      bodyHipsRef.current.position.y = hipY;
    }
    if (leftHipRef.current && leftKneeRef.current && rightHipRef.current && rightKneeRef.current) {
      leftHipRef.current.rotation.x = thighAngle;
      leftKneeRef.current.rotation.x = kneeAngle;
      rightHipRef.current.rotation.x = thighAngle;
      rightKneeRef.current.rotation.x = kneeAngle;
    }

    // 5. Torso lean (upright when standing/waving, slight forward lean when coding)
    if (torsoRef.current) {
      const targetLean = isWaving || sitBlend < 0.85 ? -0.02 : -0.12;
      torsoRef.current.rotation.x = THREE.MathUtils.damp(
        torsoRef.current.rotation.x,
        targetLean + Math.sin(t * 2) * 0.012,
        6,
        dt
      );
    }

    // 6. Head gaze: looks toward visitor when waving, glances between monitors while coding
    if (headRef.current) {
      const codingGlance = Math.sin(t * 0.85) * 0.22;
      const targetHeadY = introWaving
        ? pointer.x * 0.2
        : isClickWaving
          ? -0.35 + pointer.x * 0.18
          : codingGlance + pointer.x * 0.08;
      const targetHeadX = isWaving ? -0.04 - pointer.y * 0.1 : -0.08;
      headRef.current.rotation.y = THREE.MathUtils.damp(headRef.current.rotation.y, targetHeadY, 6, dt);
      headRef.current.rotation.x = THREE.MathUtils.damp(headRef.current.rotation.x, targetHeadX, 6, dt);
    }

    // 7. Left arm: relaxed at side when standing, reaches forward onto keyboard when seated
    if (leftArmRef.current) {
      const targetLeftX =
        sitBlend < 0.75 ? 0.08 : 0.58 + Math.sin(t * 14) * 0.04 * sitBlend;
      const targetLeftZ = sitBlend < 0.75 ? -0.14 : -0.06;
      leftArmRef.current.rotation.x = THREE.MathUtils.damp(
        leftArmRef.current.rotation.x,
        targetLeftX,
        10,
        dt
      );
      leftArmRef.current.rotation.z = THREE.MathUtils.damp(
        leftArmRef.current.rotation.z,
        targetLeftZ,
        10,
        dt
      );
    }

    // 8. Right arm: waves happily during intro or click, otherwise types on keyboard
    if (rightArmRef.current && rightForearmRef.current) {
      if (isWaving) {
        rightArmRef.current.rotation.x = THREE.MathUtils.damp(rightArmRef.current.rotation.x, 0.25, 9, dt);
        rightArmRef.current.rotation.z = THREE.MathUtils.damp(rightArmRef.current.rotation.z, 2.25, 9, dt);
        rightForearmRef.current.rotation.x = THREE.MathUtils.damp(
          rightForearmRef.current.rotation.x,
          0.18,
          10,
          dt
        );
        rightForearmRef.current.rotation.z = THREE.MathUtils.damp(
          rightForearmRef.current.rotation.z,
          0.35 + Math.sin(t * 8.5) * 0.3,
          12,
          dt
        );
      } else {
        const typeTapR = Math.cos(t * 14) * 0.04 * sitBlend;
        rightArmRef.current.rotation.x = THREE.MathUtils.damp(
          rightArmRef.current.rotation.x,
          0.58 + typeTapR,
          10,
          dt
        );
        rightArmRef.current.rotation.z = THREE.MathUtils.damp(rightArmRef.current.rotation.z, 0.04, 10, dt);
        rightForearmRef.current.rotation.x = THREE.MathUtils.damp(
          rightForearmRef.current.rotation.x,
          0.9 + typeTapR * 0.8,
          10,
          dt
        );
        rightForearmRef.current.rotation.z = THREE.MathUtils.damp(
          rightForearmRef.current.rotation.z,
          0.1,
          10,
          dt
        );
      }
    }
  });

  return (
    <group
      ref={rootRef}
      position={[0, -0.05, 0]}
      scale={isMobile ? 0.82 : 0.94}
      onClick={triggerGreeting}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* ==================== DESK STRUCTURE ==================== */}
      <group>
        <RoundedBox
          args={[3.4, 0.08, 1.5]}
          radius={0.02}
          smoothness={3}
          position={[0, DESK_TOP_Y - 0.04, -0.05]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={palette.desk} roughness={0.52} />
        </RoundedBox>

        {/* Left 3-Drawer Pedestal */}
        <group position={[-1.36, FLOOR_Y + 0.4, -0.05]}>
          <RoundedBox args={[0.62, 0.76, 1.38]} radius={0.018} smoothness={3} castShadow receiveShadow>
            <meshStandardMaterial color={palette.deskAlt} roughness={0.58} />
          </RoundedBox>
          {[0.22, 0, -0.22].map((yOff, idx) => (
            <group key={idx} position={[0, yOff, 0.695]}>
              <RoundedBox args={[0.52, 0.18, 0.02]} radius={0.008} smoothness={2} castShadow>
                <meshStandardMaterial color={palette.desk} roughness={0.5} />
              </RoundedBox>
              <mesh position={[0, 0.03, 0.018]}>
                <boxGeometry args={[0.14, 0.018, 0.015]} />
                <meshStandardMaterial color={palette.trim} roughness={0.4} metalness={0.25} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, -0.39, 0]}>
            <boxGeometry args={[0.56, 0.03, 1.3]} />
            <meshStandardMaterial color={palette.trim} roughness={0.6} />
          </mesh>
        </group>

        {/* Right Storage Pedestal */}
        <group position={[1.36, FLOOR_Y + 0.4, -0.08]}>
          <RoundedBox args={[0.62, 0.76, 1.32]} radius={0.018} smoothness={3} castShadow receiveShadow>
            <meshStandardMaterial color={palette.deskAlt} roughness={0.58} />
          </RoundedBox>
          <RoundedBox args={[0.52, 0.21, 0.02]} radius={0.008} smoothness={2} position={[0, 0.21, 0.665]}>
            <meshStandardMaterial color={palette.desk} roughness={0.5} />
          </RoundedBox>
          <mesh position={[0, 0.24, 0.683]}>
            <boxGeometry args={[0.14, 0.018, 0.015]} />
            <meshStandardMaterial color={palette.trim} roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.39, 0]}>
            <boxGeometry args={[0.56, 0.03, 1.24]} />
            <meshStandardMaterial color={palette.trim} roughness={0.6} />
          </mesh>
        </group>

        {/* Modesty back panel */}
        <mesh position={[0, FLOOR_Y + 0.56, -0.72]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.52, 0.04]} />
          <meshStandardMaterial color={palette.deskAlt} roughness={0.6} />
        </mesh>
      </group>

      {/* ==================== DUAL MONITORS ==================== */}
      <Monitor
        position={[-0.78, DESK_TOP_Y, -0.46]}
        rotation={[0, 0.24, 0]}
        texture={leftScreenTex}
        frameColor={palette.shell}
        trimColor={palette.trim}
        pulseOffset={0}
      />
      <Monitor
        position={[0.78, DESK_TOP_Y, -0.46]}
        rotation={[0, -0.22, 0]}
        texture={rightScreenTex}
        frameColor={palette.shell}
        trimColor={palette.trim}
        pulseOffset={2.1}
      />

      {/* ==================== DESK PROPS ==================== */}
      <DeskProps palette={palette} />

      {/* ==================== SWIVEL CHAIR & DEVELOPER ==================== */}
      <group position={[0.04, FLOOR_Y, 0.76]}>
        <OfficeChair palette={palette} chairRef={chairRef} />

        {/* Developer character (stands beside chair on initial load, then sits & codes) */}
        <group ref={devRef} position={[0.62, 0, 0.28]} rotation={[0, -2.32, 0]}>
          <group ref={bodyHipsRef} position={[0, THIGH_LEN + SHIN_LEN + SOLE_OFFSET, 0.04]}>
            {/* Hips */}
            <RoundedBox
              args={[0.42, 0.16, 0.3]}
              radius={0.06}
              smoothness={4}
              position={[0, 0, 0]}
              castShadow
            >
              <meshStandardMaterial color={palette.pants} roughness={0.78} />
            </RoundedBox>

            {/* Left articulated leg */}
            <group ref={leftHipRef} position={[-0.135, 0, 0]}>
              <mesh position={[0, -THIGH_LEN / 2, 0]} castShadow>
                <capsuleGeometry args={[0.095, THIGH_LEN - 0.14, 10, 18]} />
                <meshStandardMaterial color={palette.pants} roughness={0.78} />
              </mesh>
              <group ref={leftKneeRef} position={[0, -THIGH_LEN, 0]}>
                <mesh position={[0, -SHIN_LEN / 2, 0]} castShadow>
                  <capsuleGeometry args={[0.085, SHIN_LEN - 0.14, 10, 18]} />
                  <meshStandardMaterial color={palette.pants} roughness={0.78} />
                </mesh>
                {/* Sneaker resting at y = -SHIN_LEN - SOLE_OFFSET */}
                <group position={[0, -SHIN_LEN - 0.02, -0.05]}>
                  <RoundedBox args={[0.16, 0.09, 0.28]} radius={0.036} smoothness={3} castShadow>
                    <meshStandardMaterial color={palette.hoodie} roughness={0.55} />
                  </RoundedBox>
                  <RoundedBox args={[0.17, 0.04, 0.29]} radius={0.015} smoothness={2} position={[0, -0.036, 0]} castShadow>
                    <meshStandardMaterial color={palette.cream} roughness={0.65} />
                  </RoundedBox>
                </group>
              </group>
            </group>

            {/* Right articulated leg */}
            <group ref={rightHipRef} position={[0.135, 0, 0]}>
              <mesh position={[0, -THIGH_LEN / 2, 0]} castShadow>
                <capsuleGeometry args={[0.095, THIGH_LEN - 0.14, 10, 18]} />
                <meshStandardMaterial color={palette.pants} roughness={0.78} />
              </mesh>
              <group ref={rightKneeRef} position={[0, -THIGH_LEN, 0]}>
                <mesh position={[0, -SHIN_LEN / 2, 0]} castShadow>
                  <capsuleGeometry args={[0.085, SHIN_LEN - 0.14, 10, 18]} />
                  <meshStandardMaterial color={palette.pants} roughness={0.78} />
                </mesh>
                <group position={[0, -SHIN_LEN - 0.02, -0.05]}>
                  <RoundedBox args={[0.16, 0.09, 0.28]} radius={0.036} smoothness={3} castShadow>
                    <meshStandardMaterial color={palette.hoodie} roughness={0.55} />
                  </RoundedBox>
                  <RoundedBox args={[0.17, 0.04, 0.29]} radius={0.015} smoothness={2} position={[0, -0.036, 0]} castShadow>
                    <meshStandardMaterial color={palette.cream} roughness={0.65} />
                  </RoundedBox>
                </group>
              </group>
            </group>

            {/* Torso + Arms + Head */}
            <group ref={torsoRef} position={[0, 0.07, 0]}>
              <RoundedBox
                args={[0.48, 0.56, 0.28]}
                radius={0.11}
                smoothness={4}
                position={[0, 0.29, 0]}
                castShadow
                receiveShadow
              >
                <meshStandardMaterial color={palette.hoodie} roughness={0.65} />
              </RoundedBox>
              <mesh position={[0, 0.56, 0.01]} rotation={[Math.PI / 2 + 0.12, 0, 0]} castShadow>
                <torusGeometry args={[0.11, 0.032, 12, 24]} />
                <meshStandardMaterial color={palette.hoodieDark} roughness={0.68} />
              </mesh>

              {/* Left Arm */}
              <group ref={leftArmRef} position={[-0.27, 0.48, -0.02]} rotation={[0.08, 0, -0.14]}>
                <mesh castShadow>
                  <sphereGeometry args={[0.082, 14, 14]} />
                  <meshStandardMaterial color={palette.hoodie} roughness={0.65} />
                </mesh>
                <mesh position={[0, -0.115, 0]} castShadow>
                  <capsuleGeometry args={[0.068, 0.16, 8, 14]} />
                  <meshStandardMaterial color={palette.hoodie} roughness={0.65} />
                </mesh>
                <group position={[0, -0.23, 0]} rotation={[0.9, 0, -0.12]}>
                  <mesh position={[0, -0.145, 0]} castShadow>
                    <capsuleGeometry args={[0.058, 0.22, 8, 14]} />
                    <meshStandardMaterial color={palette.hoodie} roughness={0.65} />
                  </mesh>
                  <RoundedBox args={[0.08, 0.04, 0.1]} radius={0.018} smoothness={3} position={[0.01, -0.29, -0.01]} castShadow>
                    <meshStandardMaterial color={SKIN} roughness={0.58} />
                  </RoundedBox>
                </group>
              </group>

              {/* Right Arm (waving on intro / click, typing when seated) */}
              <group ref={rightArmRef} position={[0.27, 0.48, -0.02]} rotation={[0.25, 0, 2.25]}>
                <mesh castShadow>
                  <sphereGeometry args={[0.082, 14, 14]} />
                  <meshStandardMaterial color={palette.hoodie} roughness={0.65} />
                </mesh>
                <mesh position={[0, -0.115, 0]} castShadow>
                  <capsuleGeometry args={[0.068, 0.16, 8, 14]} />
                  <meshStandardMaterial color={palette.hoodie} roughness={0.65} />
                </mesh>
                <group ref={rightForearmRef} position={[0, -0.23, 0]} rotation={[0.18, 0, 0.35]}>
                  <mesh position={[0, -0.145, 0]} castShadow>
                    <capsuleGeometry args={[0.058, 0.22, 8, 14]} />
                    <meshStandardMaterial color={palette.hoodie} roughness={0.65} />
                  </mesh>
                  <group position={[-0.01, -0.29, -0.01]}>
                    <RoundedBox args={[0.088, 0.042, 0.1]} radius={0.018} smoothness={3} castShadow>
                      <meshStandardMaterial color={SKIN} roughness={0.58} />
                    </RoundedBox>
                    <mesh position={[-0.045, 0, -0.02]} rotation={[0.2, 0.5, 0]}>
                      <capsuleGeometry args={[0.014, 0.04, 6, 8]} />
                      <meshStandardMaterial color={SKIN} roughness={0.58} />
                    </mesh>
                  </group>
                </group>
              </group>

              {/* Head & Developer Headset (facing -Z) */}
              <group ref={headRef} position={[0, 0.64, -0.02]}>
                <mesh position={[0, 0.02, 0]}>
                  <cylinderGeometry args={[0.075, 0.085, 0.12, 16]} />
                  <meshStandardMaterial color={SKIN_SHADOW} roughness={0.62} />
                </mesh>
                <mesh position={[0, 0.25, 0]} scale={[0.98, 1.08, 1.0]} castShadow receiveShadow>
                  <sphereGeometry args={[0.23, 28, 28]} />
                  <meshStandardMaterial color={SKIN} roughness={0.58} />
                </mesh>
                <mesh position={[0, 0.31, 0.02]} scale={[1.04, 0.9, 1.04]} castShadow>
                  <sphereGeometry args={[0.228, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
                  <meshStandardMaterial color={HAIR} roughness={0.82} />
                </mesh>
                <mesh position={[0, 0.23, 0.08]} scale={[0.98, 0.9, 0.82]}>
                  <sphereGeometry args={[0.21, 20, 20]} />
                  <meshStandardMaterial color={HAIR} roughness={0.82} />
                </mesh>

                <mesh position={[-0.075, 0.25, -0.205]}>
                  <sphereGeometry args={[0.022, 12, 12]} />
                  <meshStandardMaterial color="#1B1917" roughness={0.2} />
                </mesh>
                <mesh position={[0.075, 0.25, -0.205]}>
                  <sphereGeometry args={[0.022, 12, 12]} />
                  <meshStandardMaterial color="#1B1917" roughness={0.2} />
                </mesh>
                <mesh position={[0, 0.21, -0.225]}>
                  <sphereGeometry args={[0.022, 12, 12]} />
                  <meshStandardMaterial color={SKIN_SHADOW} roughness={0.6} />
                </mesh>
                <mesh position={[0, 0.165, -0.205]} rotation={[-0.2, 0, Math.PI]}>
                  <torusGeometry args={[0.04, 0.008, 8, 18, Math.PI]} />
                  <meshStandardMaterial color="#8F4938" roughness={0.55} />
                </mesh>

                {/* Headset with Boom Mic */}
                <group position={[0, 0.25, 0]}>
                  <mesh position={[0, 0.04, 0]}>
                    <torusGeometry args={[0.245, 0.018, 12, 30, Math.PI]} />
                    <meshStandardMaterial color={palette.shell} roughness={0.42} />
                  </mesh>
                  <mesh position={[-0.245, -0.01, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                    <cylinderGeometry args={[0.068, 0.068, 0.046, 20]} />
                    <meshStandardMaterial color={palette.shell} roughness={0.45} />
                  </mesh>
                  <mesh position={[-0.268, -0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.04, 0.04, 0.012, 16]} />
                    <meshStandardMaterial color={palette.accent} roughness={0.4} />
                  </mesh>
                  <mesh position={[0.245, -0.01, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                    <cylinderGeometry args={[0.068, 0.068, 0.046, 20]} />
                    <meshStandardMaterial color={palette.shell} roughness={0.45} />
                  </mesh>
                  <mesh position={[0.268, -0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.04, 0.04, 0.012, 16]} />
                    <meshStandardMaterial color={palette.accent} roughness={0.4} />
                  </mesh>
                  <mesh position={[0.23, -0.06, -0.1]} rotation={[Math.PI / 2 - 0.35, 0, -0.35]}>
                    <capsuleGeometry args={[0.008, 0.16, 6, 10]} />
                    <meshStandardMaterial color={palette.trim} roughness={0.45} />
                  </mesh>
                  <mesh position={[0.17, -0.095, -0.18]}>
                    <sphereGeometry args={[0.016, 10, 10]} />
                    <meshStandardMaterial color={palette.trim} roughness={0.5} />
                  </mesh>
                </group>
              </group>

              {/* Celebratory sparks when waving */}
              <WaveSparks burstRef={waveProgress} accent={palette.accent} />
            </group>
          </group>
        </group>
      </group>

      {/* Subtle hover indicator ring under chair */}
      <Float speed={1.5} floatIntensity={0.05} rotationIntensity={0}>
        <mesh
          position={[0.04, FLOOR_Y + 0.004, 0.76]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.42, 0.445, 48]} />
          <meshBasicMaterial
            color={palette.accent}
            transparent
            opacity={hovered ? 0.65 : 0.22}
          />
        </mesh>
      </Float>
    </group>
  );
}
