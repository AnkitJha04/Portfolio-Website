import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "@/hooks/useTheme";
import earthMap from "@/assets/earth-map.jpg";

// The dotted map texture is not a perfect equirectangular projection, so real
// coordinates are first converted to texture pixels, then to sphere UV space.
const TEX_W = 1920;
const TEX_H = 960;
const PX_PER_LON = 5.44; // measured from the texture
const PX_PER_LAT = 5.9;
const X_AT_LON0 = 862;
const Y_AT_LAT0 = 581;

function geoToVec3(latDeg: number, lonDeg: number, r: number) {
  const u = (X_AT_LON0 + lonDeg * PX_PER_LON) / TEX_W;
  const v = (Y_AT_LAT0 - latDeg * PX_PER_LAT) / TEX_H;
  const lat = 90 - v * 180;
  const lon = (u - 0.5) * 360;
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function Globe({ isLight }: { isLight: boolean }) {
  const group = useRef<THREE.Group>(null);
  // Navi Mumbai: 19.03 N, 73.02 E
  const marker = useMemo(() => geoToVec3(19.03, 73.02, 1.62), []);
  const pulse = useRef<THREE.Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, earthMap);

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
        <meshBasicMaterial
          color={isLight ? "#2563EB" : "#1D4ED8"}
          wireframe
          transparent
          opacity={isLight ? 0.22 : 0.16}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.595, 64, 64]} />
        <meshBasicMaterial
          map={texture}
          transparent
          opacity={isLight ? 0.9 : 0.95}
          blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
          color={isLight ? "#1D4ED8" : "#8FC3FF"}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.58, 48, 48]} />
        <meshStandardMaterial
          color={isLight ? "#EEF3FF" : "#0A0F1F"}
          emissive={isLight ? "#DCE7FF" : "#111C3A"}
          emissiveIntensity={isLight ? 0.35 : 0.8}
          roughness={0.6}
          metalness={0.4}
        />
      </mesh>
      <group position={marker}>
        <mesh>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color={isLight ? "#6D28D9" : "#7C3AED"} />
        </mesh>
        <mesh ref={pulse}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color={isLight ? "#2563EB" : "#3B82F6"} transparent opacity={0.5} />
        </mesh>
      </group>
    </group>
  );
}

export default function GlobeScene() {
  const { isLight } = useTheme();
  return (
    <Canvas dpr={[1, 1.8]} camera={{ position: [0, 0, 4.4], fov: 45 }} gl={{ alpha: true }}>
      <ambientLight intensity={isLight ? 1.1 : 0.7} />
      <pointLight position={[4, 3, 5]} intensity={60} color={isLight ? "#93B4FF" : "#3B82F6"} />
      <Globe isLight={isLight} />
      <Sparkles
        count={70}
        scale={7}
        size={2}
        speed={0.25}
        color={isLight ? "#4B6BC4" : "#7CA8FF"}
        opacity={isLight ? 0.45 : 0.6}
      />
      <OrbitControls enablePan={false} enableZoom={false} />
    </Canvas>
  );
}