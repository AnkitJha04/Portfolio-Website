import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Grid, OrbitControls, Sparkles, Torus } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Generative robotic core: a procedurally built articulated joint assembly.
 * Swap for a GLTF asset via drei's useGLTF when a premium model is licensed.
 */
function RoboticCore() {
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
            color="#3B82F6"
            emissive="#3B82F6"
            emissiveIntensity={1.4}
            roughness={0.15}
            metalness={0.9}
            wireframe
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color="#7C3AED"
            emissive="#7C3AED"
            emissiveIntensity={2}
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
                color="#93B4FF"
                emissive="#3B82F6"
                emissiveIntensity={0.7}
                metalness={1}
                roughness={0.25}
              />
            </mesh>
            <mesh position={[2.55, 0, 0]}>
              <boxGeometry args={[0.28, 0.28, 0.28]} />
              <meshStandardMaterial
                color="#7C3AED"
                emissive="#7C3AED"
                emissiveIntensity={1.3}
                metalness={0.95}
                roughness={0.2}
              />
            </mesh>
          </group>
        );
      })}

      <Torus args={[2.9, 0.012, 8, 128]} rotation={[Math.PI / 2.1, 0, 0]}>
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.55} />
      </Torus>
      <Torus args={[3.4, 0.01, 8, 128]} rotation={[Math.PI / 1.7, 0.5, 0]}>
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.4} />
      </Torus>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [-2.2, 1.4, 7.4], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[6, 6, 6]} intensity={90} color="#3B82F6" />
      <pointLight position={[-6, -3, -4]} intensity={70} color="#7C3AED" />

      <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.9}>
        <RoboticCore />
      </Float>

      <Sparkles count={140} scale={13} size={2.4} speed={0.3} color="#7CA8FF" opacity={0.7} />

      <Grid
        position={[0, -2.6, 0]}
        args={[40, 40]}
        cellSize={0.6}
        cellThickness={0.6}
        cellColor="#1E3A8A"
        sectionSize={3}
        sectionThickness={1}
        sectionColor="#3B82F6"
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