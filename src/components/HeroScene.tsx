import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Icosahedron,
  Sparkles,
  Stars,
  Torus,
  TorusKnot,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  progressRef: React.MutableRefObject<number>;
}

function CameraRig({ progressRef }: SceneProps) {
  useFrame(({ camera, clock }) => {
    const p = progressRef.current; // 0 -> 1
    // Smoothly zoom out from extreme close-up to wide reveal
    const targetZ = 0.6 + p * 9.5;
    const targetY = 0.05 + p * 0.6;
    const t = clock.getElapsedTime();
    const driftX = Math.sin(t * 0.25) * 0.15 * (1 - p * 0.4);
    const driftY = Math.cos(t * 0.2) * 0.1 * (1 - p * 0.4);

    camera.position.x += (driftX - camera.position.x) * 0.04;
    camera.position.y += (targetY + driftY - camera.position.y) * 0.05;
    camera.position.z += (targetZ - camera.position.z) * 0.06;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Core({ progressRef }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = t * 0.12 + progressRef.current * 0.6;
      group.current.rotation.x = Math.sin(t * 0.2) * 0.08;
    }
    if (inner.current) {
      inner.current.rotation.x = t * 0.4;
      inner.current.rotation.y = -t * 0.3;
      const s = 1 + Math.sin(t * 1.2) * 0.03;
      inner.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={group}>
      {/* Glowing inner core */}
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.55, 2]} />
        <meshStandardMaterial
          color="#d5c8ff"
          emissive="#60519b"
          emissiveIntensity={2.4}
          roughness={0.15}
          metalness={0.6}
        />
      </mesh>

      {/* Glass shell */}
      <mesh>
        <icosahedronGeometry args={[1.05, 4]} />
        <MeshTransmissionMaterial
          thickness={0.6}
          roughness={0.05}
          transmission={1}
          ior={1.4}
          chromaticAberration={0.06}
          backside
          color="#d5c8ff"
          attenuationColor="#60519b"
          attenuationDistance={1.4}
        />
      </mesh>

      {/* Orbiting metallic rings */}
      <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.6}>
        <Torus args={[1.7, 0.012, 32, 200]} rotation={[Math.PI / 2.4, 0, 0]}>
          <meshStandardMaterial color="#e5dfff" metalness={1} roughness={0.15} emissive="#60519b" emissiveIntensity={0.4} />
        </Torus>
      </Float>
      <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.5}>
        <Torus args={[2.1, 0.008, 32, 200]} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <meshStandardMaterial color="#e3d5ff" metalness={1} roughness={0.18} emissive="#8a4bff" emissiveIntensity={0.45} />
        </Torus>
      </Float>
      <Float speed={0.9} rotationIntensity={0.4} floatIntensity={0.7}>
        <TorusKnot args={[2.5, 0.014, 220, 16, 2, 5]}>
          <meshStandardMaterial color="#e5dfff" metalness={1} roughness={0.22} emissive="#60519b" emissiveIntensity={0.25} />
        </TorusKnot>
      </Float>

      {/* Floating satellite shards */}
      {Array.from({ length: 14 }).map((_, i) => {
        const angle = (i / 14) * Math.PI * 2;
        const r = 3.2 + (i % 3) * 0.4;
        return (
          <Float key={i} speed={1 + (i % 3) * 0.3} rotationIntensity={1.2} floatIntensity={1.4}>
            <Icosahedron args={[0.07 + (i % 4) * 0.03, 0]} position={[Math.cos(angle) * r, Math.sin(angle * 1.2) * 0.6, Math.sin(angle) * r]}>
              <meshStandardMaterial color="#e5dfff" metalness={0.9} roughness={0.2} emissive="#60519b" emissiveIntensity={0.6} />
            </Icosahedron>
          </Float>
        );
      })}
    </group>
  );
}

function Atmosphere() {
  return (
    <>
      <fog attach="fog" args={["#13141c", 6, 22]} />
      <Sparkles count={140} scale={[14, 8, 14]} size={2.4} speed={0.25} color="#d5c8ff" opacity={0.7} />
      <Sparkles count={80} scale={[20, 12, 20]} size={1.2} speed={0.15} color="#c8a8ff" opacity={0.5} />
      <Stars radius={60} depth={40} count={1800} factor={2.2} fade speed={0.6} />
    </>
  );
}

export default function HeroScene({ progressRef }: SceneProps) {
  const dpr = useMemo<[number, number]>(() => [1, 1.6], []);
  return (
    <Canvas
      dpr={dpr}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      camera={{ position: [0, 0.05, 0.6], fov: 42, near: 0.05, far: 200 }}
    >
      <color attach="background" args={["#13141c"]} />
      <CameraRig progressRef={progressRef} />

      <ambientLight intensity={0.25} />
      <pointLight position={[3, 2, 4]} intensity={2.2} color="#60519b" />
      <pointLight position={[-4, -1, -3]} intensity={1.6} color="#a070ff" />
      <directionalLight position={[5, 6, 2]} intensity={0.6} color="#ffffff" />

      <Suspense fallback={null}>
        <Core progressRef={progressRef} />
        <Atmosphere />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
