import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Grid, OrbitControls, Sparkles, Torus } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { useTheme } from "@/hooks/useTheme";

type Palette = {
  core: string;
  accent: string;
  strut: string;
  ring: string;
  ringAlt: string;
  sparkle: string;
  cell: string;
  section: string;
  emissive: number;
  ringOpacity: number;
  sparkleOpacity: number;
  ambient: number;
};

const DARK: Palette = {
  core: "#3B82F6",
  accent: "#7C3AED",
  strut: "#93B4FF",
  ring: "#3B82F6",
  ringAlt: "#7C3AED",
  sparkle: "#7CA8FF",
  cell: "#1E3A8A",
  section: "#3B82F6",
  emissive: 1,
  ringOpacity: 0.55,
  sparkleOpacity: 0.7,
  ambient: 0.35,
};

const LIGHT: Palette = {
  core: "#1D4ED8",
  accent: "#5B21B6",
  strut: "#3B5FA8",
  ring: "#2563EB",
  ringAlt: "#6D28D9",
  sparkle: "#4B6BC4",
  cell: "#C3D2F0",
  section: "#7C9CE8",
  emissive: 0.25,
  ringOpacity: 0.75,
  sparkleOpacity: 0.5,
  ambient: 1.1,
};

/**
 * Procedural 6-axis robotic arm built from primitives, animated with a slow
 * pick-and-place style joint cycle. Colours are driven by the active theme.
 */
function Metal({ p, tone = "body" }: { p: Palette; tone?: "body" | "joint" | "accent" }) {
  const color = tone === "body" ? p.strut : tone === "joint" ? p.core : p.accent;
  return (
    <meshStandardMaterial
      color={color}
      emissive={tone === "body" ? p.core : color}
      emissiveIntensity={(tone === "body" ? 0.18 : 0.85) * p.emissive}
      metalness={0.95}
      roughness={tone === "body" ? 0.32 : 0.18}
    />
  );
}

function RoboticArm({ p }: { p: Palette }) {
  const base = useRef<THREE.Group>(null);
  const shoulder = useRef<THREE.Group>(null);
  const elbow = useRef<THREE.Group>(null);
  const wrist = useRef<THREE.Group>(null);
  const jawL = useRef<THREE.Mesh>(null);
  const jawR = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (base.current) base.current.rotation.y = Math.sin(t * 0.32) * 0.75;
    if (shoulder.current) shoulder.current.rotation.z = -0.5 + Math.sin(t * 0.45) * 0.28;
    if (elbow.current) elbow.current.rotation.z = 1.05 + Math.sin(t * 0.45 + 1.1) * 0.42;
    if (wrist.current) wrist.current.rotation.z = Math.sin(t * 0.6 + 0.4) * 0.35;
    const grip = 0.11 + (Math.sin(t * 0.9) + 1) * 0.05;
    if (jawL.current) jawL.current.position.z = grip;
    if (jawR.current) jawR.current.position.z = -grip;
  });

  return (
    <group position={[0, -1.7, 0]} scale={1.05}>
      {/* plinth */}
      <mesh position={[0, 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.95, 1.15, 0.16, 48]} />
        <Metal p={p} />
      </mesh>
      <Torus args={[0.98, 0.012, 8, 96]} position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color={p.ring} transparent opacity={p.ringOpacity} />
      </Torus>

      <group ref={base}>
        {/* turret */}
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.5, 0.62, 0.5, 32]} />
          <Metal p={p} />
        </mesh>
        <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.62, 24]} />
          <Metal p={p} tone="joint" />
        </mesh>

        <group ref={shoulder} position={[0, 0.72, 0]}>
          {/* upper arm */}
          <mesh position={[0, 0.95, 0]}>
            <boxGeometry args={[0.34, 1.9, 0.46]} />
            <Metal p={p} />
          </mesh>
          <mesh position={[0, 0.95, 0.26]}>
            <boxGeometry args={[0.06, 1.5, 0.02]} />
            <meshBasicMaterial color={p.ring} transparent opacity={0.85} />
          </mesh>

          <group ref={elbow} position={[0, 1.9, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.2, 0.2, 0.52, 24]} />
              <Metal p={p} tone="joint" />
            </mesh>
            {/* forearm */}
            <mesh position={[0, 0.75, 0]}>
              <boxGeometry args={[0.26, 1.5, 0.34]} />
              <Metal p={p} />
            </mesh>
            <mesh position={[0, 0.75, 0.19]}>
              <boxGeometry args={[0.05, 1.15, 0.02]} />
              <meshBasicMaterial color={p.ringAlt} transparent opacity={0.85} />
            </mesh>

            <group ref={wrist} position={[0, 1.5, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.16, 0.16, 0.4, 20]} />
                <Metal p={p} tone="joint" />
              </mesh>
              <mesh position={[0, 0.26, 0]}>
                <boxGeometry args={[0.24, 0.3, 0.3]} />
                <Metal p={p} />
              </mesh>
              <mesh ref={jawL} position={[0, 0.52, 0.14]}>
                <boxGeometry args={[0.1, 0.34, 0.07]} />
                <Metal p={p} tone="accent" />
              </mesh>
              <mesh ref={jawR} position={[0, 0.52, -0.14]}>
                <boxGeometry args={[0.1, 0.34, 0.07]} />
                <Metal p={p} tone="accent" />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

export default function HeroScene() {
  const { isLight } = useTheme();
  const p = isLight ? LIGHT : DARK;
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0.6, 1.2, 9.2], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={p.ambient} />
      <pointLight position={[6, 6, 6]} intensity={90} color={p.ring} />
      <pointLight position={[-6, -3, -4]} intensity={70} color={p.ringAlt} />

      <group position={[2.5, -0.2, 0]} scale={0.62}>
        <Float speed={1} rotationIntensity={0.06} floatIntensity={0.3}>
          <RoboticArm p={p} />
        </Float>
      </group>

      <Sparkles
        count={140}
        scale={13}
        size={2.4}
        speed={0.3}
        color={p.sparkle}
        opacity={p.sparkleOpacity}
      />

      <Grid
        position={[0, -2.6, 0]}
        args={[40, 40]}
        cellSize={0.6}
        cellThickness={0.6}
        cellColor={p.cell}
        sectionSize={3}
        sectionThickness={1}
        sectionColor={p.section}
        fadeDistance={26}
        fadeStrength={1.6}
        infiniteGrid
      />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.4}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2}
        target={[1.1, 0.3, 0]}
      />
    </Canvas>
  );
}