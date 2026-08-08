import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Grid, OrbitControls, Sparkles, Torus } from "@react-three/drei";
import { useMemo, useRef } from "react";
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
 * Generative robotic core: a procedurally built articulated joint assembly.
 * Swap for a GLTF asset via drei's useGLTF when a premium model is licensed.
 */
function RoboticCore({ p }: { p: Palette }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.25;
    if (inner.current) {
      inner.current.rotation.x += delta * 0.4;
      inner.current.rotation.z -= delta * 0.2;
      const t = state.clock.elapsedTime;
      inner.current.scale.setScalar(1 + Math.sin(t * 1.4) * 0.04);
    }
  });

  const arms = useMemo(() => [0, 1, 2, 3, 4, 5], []);

  return (
    <group ref={group}>
      <group ref={inner}>
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color={p.core}
            emissive={p.core}
            emissiveIntensity={1.4 * p.emissive}
            roughness={0.15}
            metalness={0.9}
            wireframe
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color={p.accent}
            emissive={p.accent}
            emissiveIntensity={2 * p.emissive}
            roughness={0.05}
            metalness={1}
          />
        </mesh>
      </group>

      {arms.map((i) => {
        const angle = (i / arms.length) * Math.PI * 2;
        return (
          <group key={i} rotation={[0, angle, 0]}>
            <mesh position={[1.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.045, 0.045, 1.3, 12]} />
              <meshStandardMaterial
                color={p.strut}
                emissive={p.core}
                emissiveIntensity={0.7 * p.emissive}
                metalness={1}
                roughness={0.25}
              />
            </mesh>
            <mesh position={[2.55, 0, 0]}>
              <boxGeometry args={[0.28, 0.28, 0.28]} />
              <meshStandardMaterial
                color={p.accent}
                emissive={p.accent}
                emissiveIntensity={1.3 * p.emissive}
                metalness={0.95}
                roughness={0.2}
              />
            </mesh>
          </group>
        );
      })}

      <Torus args={[2.9, 0.012, 8, 128]} rotation={[Math.PI / 2.1, 0, 0]}>
        <meshBasicMaterial color={p.ring} transparent opacity={p.ringOpacity} />
      </Torus>
      <Torus args={[3.4, 0.01, 8, 128]} rotation={[Math.PI / 1.7, 0.5, 0]}>
        <meshBasicMaterial color={p.ringAlt} transparent opacity={p.ringOpacity * 0.75} />
      </Torus>
    </group>
  );
}

export default function HeroScene() {
  const { isLight } = useTheme();
  const p = isLight ? LIGHT : DARK;
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [-2.2, 1.4, 7.4], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={p.ambient} />
      <pointLight position={[6, 6, 6]} intensity={90} color={p.ring} />
      <pointLight position={[-6, -3, -4]} intensity={70} color={p.ringAlt} />

      <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.9}>
        <RoboticCore p={p} />
      </Float>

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
        maxPolarAngle={Math.PI / 1.9}
        target={[-0.6, 0, 0]}
      />
    </Canvas>
  );
}