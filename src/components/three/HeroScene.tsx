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

const BOOMS: Array<[number, number]> = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];

function Rotor({ p, dir }: { p: Palette; dir: number }) {
  const blades = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (blades.current) blades.current.rotation.y += delta * 14 * dir;
  });
  return (
    <group>
      {/* motor can */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.2, 20]} />
        <Metal p={p} tone="joint" />
      </mesh>
      {/* prop guard */}
      <Torus args={[0.62, 0.018, 8, 64]} position={[0, 0.26, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color={p.ring} transparent opacity={p.ringOpacity} />
      </Torus>
      <group ref={blades} position={[0, 0.24, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]} position={[0, 0, 0]}>
            <boxGeometry args={[1.05, 0.015, 0.12]} />
            <meshStandardMaterial
              color={p.strut}
              emissive={p.ring}
              emissiveIntensity={0.5 * p.emissive}
              transparent
              opacity={0.55}
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Drone({ p }: { p: Palette }) {
  const body = useRef<THREE.Group>(null);
  const beacon = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (body.current) {
      body.current.position.y = Math.sin(t * 0.9) * 0.09;
      body.current.rotation.z = Math.sin(t * 0.6) * 0.06;
      body.current.rotation.x = Math.sin(t * 0.5 + 1) * 0.05;
    }
    if (beacon.current) {
      const m = beacon.current.material as THREE.MeshBasicMaterial;
      m.opacity = 0.35 + (Math.sin(t * 3) + 1) * 0.3;
    }
  });

  return (
    <group ref={body}>
      {/* central fuselage */}
      <mesh>
        <boxGeometry args={[1.1, 0.26, 0.8]} />
        <Metal p={p} />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[0.72, 0.14, 0.56]} />
        <Metal p={p} tone="joint" />
      </mesh>
      {/* status beacon */}
      <mesh ref={beacon} position={[0, 0.3, 0]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color={p.ringAlt} transparent opacity={0.6} />
      </mesh>
      {/* gimbal camera */}
      <group position={[0.42, -0.2, 0]}>
        <mesh>
          <sphereGeometry args={[0.16, 20, 20]} />
          <Metal p={p} tone="joint" />
        </mesh>
        <mesh position={[0.13, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.09, 0.1, 20]} />
          <meshBasicMaterial color={p.accent} />
        </mesh>
      </group>
      {/* landing skids */}
      {[-0.32, 0.32].map((z) => (
        <mesh key={z} position={[0, -0.42, z]}>
          <boxGeometry args={[1.0, 0.05, 0.05]} />
          <Metal p={p} tone="body" />
        </mesh>
      ))}
      {[-0.32, 0.32].map((z) => (
        <mesh key={`leg${z}`} position={[0, -0.28, z]}>
          <boxGeometry args={[0.06, 0.3, 0.06]} />
          <Metal p={p} tone="body" />
        </mesh>
      ))}
      {/* booms + rotors */}
      {BOOMS.map(([sx, sz]) => {
        const x = sx * 0.9;
        const z = sz * 0.9;
        return (
          <group key={`${sx}${sz}`}>
            <mesh position={[x / 2, 0.02, z / 2]} rotation={[0, Math.atan2(-z, x), 0]}>
              <boxGeometry args={[Math.hypot(x, z), 0.1, 0.14]} />
              <Metal p={p} />
            </mesh>
            <group position={[x, 0.06, z]}>
              <Rotor p={p} dir={sx * sz} />
            </group>
          </group>
        );
      })}
    </group>
  );
}

export default function HeroScene() {
  const { isLight } = useTheme();
  const p = isLight ? LIGHT : DARK;
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 1.7, 8.2], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={p.ambient} />
      <pointLight position={[6, 6, 6]} intensity={90} color={p.ring} />
      <pointLight position={[-6, -3, -4]} intensity={70} color={p.ringAlt} />

      <group position={[0, -0.15, 0]} scale={0.95}>
        <Float speed={1} rotationIntensity={0.08} floatIntensity={0.35}>
          <Drone p={p} />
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
        position={[0, -2.2, 0]}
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
        autoRotateSpeed={0.6}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 2}
        target={[0, -0.15, 0]}
      />
    </Canvas>
  );
}
