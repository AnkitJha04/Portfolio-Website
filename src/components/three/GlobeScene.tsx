import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

// Navi Mumbai: 19.03 N, 73.02 E
function latLonToVec3(lat: number, lon: number, r: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function Globe() {
  const group = useRef<THREE.Group>(null);
  const marker = useMemo(() => latLonToVec3(19.03, 73.02, 1.62), []);
  const pulse = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.14;
    if (pulse.current) {
      const s = 1 + (Math.sin(state.clock.elapsedTime * 2) + 1) * 0.5;
      pulse.current.scale.setScalar(s);
      (pulse.current.material as THREE.MeshBasicMaterial).opacity = 0.55 / s;
    }
  });

  return (
    <group ref={group} rotation={[0.25, -1.2, 0.1]}>
      <mesh>
        <sphereGeometry args={[1.6, 48, 48]} />
        <meshBasicMaterial color="#1D4ED8" wireframe transparent opacity={0.28} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.58, 48, 48]} />
        <meshStandardMaterial
          color="#0A0F1F"
          emissive="#111C3A"
          emissiveIntensity={0.8}
          roughness={0.6}
          metalness={0.4}
        />
      </mesh>
      <group position={marker}>
        <mesh>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#7C3AED" />
        </mesh>
        <mesh ref={pulse}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color="#3B82F6" transparent opacity={0.5} />
        </mesh>
      </group>
    </group>
  );
}

export default function GlobeScene() {
  return (
    <Canvas dpr={[1, 1.8]} camera={{ position: [0, 0, 4.4], fov: 45 }} gl={{ alpha: true }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 3, 5]} intensity={60} color="#3B82F6" />
      <Globe />
      <Sparkles count={70} scale={7} size={2} speed={0.25} color="#7CA8FF" opacity={0.6} />
      <OrbitControls enablePan={false} enableZoom={false} />
    </Canvas>
  );
}