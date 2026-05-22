import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Sparkles,
  Stars,
  Html,
  Text,
  Billboard,
} from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
  DepthOfField,
  Vignette,
} from "@react-three/postprocessing";
import * as THREE from "three";
import { Edit3, BrainCircuit, Layers, ImageIcon, Sparkles as SparklesIcon, CheckCircle } from "lucide-react";

interface SceneProps {
  progressRef: React.MutableRefObject<number>;
}

/* ── Step layout — tighter zig-zag ──────────────── */
const STEP_DATA = [
  {
    n: "01",
    t: "Input Prompt or Idea",
    d: "Start with a text description, image, or conceptual sketch.",
    Icon: Edit3,
    pos: [-2.5, 0, 0] as [number, number, number],
    color: "#60519b",
    emissive: "#60519b",
  },
  {
    n: "02",
    t: "Understand Intent",
    d: "AI parses creative context, brand guidelines, and stylistic nuances.",
    Icon: BrainCircuit,
    pos: [2.5, 0, -8] as [number, number, number],
    color: "#bfc0d1",
    emissive: "#bfc0d1",
  },
  {
    n: "03",
    t: "Multimodal Processing",
    d: "Simultaneous interpretation of text, layout, and visual anchors.",
    Icon: Layers,
    pos: [-2.5, 0, -16] as [number, number, number],
    color: "#a89cf0",
    emissive: "#8a4bff",
  },
  {
    n: "04",
    t: "Generation Pipeline",
    d: "High-performance diffusion models render the foundational visuals.",
    Icon: ImageIcon,
    pos: [2.5, 0, -24] as [number, number, number],
    color: "#d5c8ff",
    emissive: "#60519b",
  },
  {
    n: "05",
    t: "Asset Enhancement",
    d: "Automated upscaling, detailing, and quality refinement.",
    Icon: SparklesIcon,
    pos: [-2.5, 0, -32] as [number, number, number],
    color: "#60519b",
    emissive: "#60519b",
  },
  {
    n: "06",
    t: "Final Output",
    d: "Production-ready multimodal assets delivered instantly.",
    Icon: CheckCircle,
    pos: [2.5, 0, -40] as [number, number, number],
    color: "#bfc0d1",
    emissive: "#bfc0d1",
  },
];

/* ── Smooth-step easing helper ──────────────────── */
function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

/* ── Camera rig — manual keyframe interpolation ─── */
interface CamKF {
  p: number;
  pos: THREE.Vector3;
  look: THREE.Vector3;
}

const CAM_KEYFRAMES: CamKF[] = [
  // Step 1
  { p: 0.0,   pos: new THREE.Vector3(-0.5, 1.4, 5),      look: new THREE.Vector3(-2.5, 1.2, 0) },
  { p: 0.1,   pos: new THREE.Vector3(1, 3, -1),          look: new THREE.Vector3(0, 0.8, -4) },
  // Step 2
  { p: 0.2,   pos: new THREE.Vector3(3.5, 1.4, -3.5),    look: new THREE.Vector3(2.5, 1.2, -8) },
  { p: 0.3,   pos: new THREE.Vector3(-0.5, 3, -9.5),     look: new THREE.Vector3(-1, 0.8, -12) },
  // Step 3
  { p: 0.4,   pos: new THREE.Vector3(-3.5, 1.4, -12),    look: new THREE.Vector3(-2.5, 1.2, -16) },
  { p: 0.5,   pos: new THREE.Vector3(0.5, 3, -17.5),     look: new THREE.Vector3(1, 0.8, -20) },
  // Step 4
  { p: 0.6,   pos: new THREE.Vector3(3.5, 1.4, -20),     look: new THREE.Vector3(2.5, 1.2, -24) },
  { p: 0.7,   pos: new THREE.Vector3(-0.5, 3, -25.5),    look: new THREE.Vector3(-1, 0.8, -28) },
  // Step 5
  { p: 0.8,   pos: new THREE.Vector3(-3.5, 1.4, -28),    look: new THREE.Vector3(-2.5, 1.2, -32) },
  { p: 0.9,   pos: new THREE.Vector3(0.5, 3, -33.5),     look: new THREE.Vector3(1, 0.8, -36) },
  // Step 6
  { p: 1.0,   pos: new THREE.Vector3(3.5, 1.4, -36),     look: new THREE.Vector3(2.5, 1.2, -40) },
];

function CameraRig({ progressRef }: SceneProps) {
  const lookCurrent = useRef(new THREE.Vector3(-2.5, 0, 0));

  useFrame(({ camera, clock }) => {
    const p = Math.max(0, Math.min(1, progressRef.current));
    const t = clock.getElapsedTime();

    let a = CAM_KEYFRAMES[0];
    let b = CAM_KEYFRAMES[CAM_KEYFRAMES.length - 1];
    for (let i = 0; i < CAM_KEYFRAMES.length - 1; i++) {
      if (p >= CAM_KEYFRAMES[i].p && p <= CAM_KEYFRAMES[i + 1].p) {
        a = CAM_KEYFRAMES[i];
        b = CAM_KEYFRAMES[i + 1];
        break;
      }
    }

    const segLen = b.p - a.p;
    const local = segLen > 0 ? (p - a.p) / segLen : 0;
    const eased = smoothstep(local);

    const targetPos = new THREE.Vector3().lerpVectors(a.pos, b.pos, eased);
    const targetLook = new THREE.Vector3().lerpVectors(a.look, b.look, eased);

    targetPos.x += Math.sin(t * 0.18) * 0.06;
    targetPos.y += Math.cos(t * 0.14) * 0.04;

    camera.position.lerp(targetPos, 0.12);
    lookCurrent.current.lerp(targetLook, 0.12);
    camera.lookAt(lookCurrent.current);
  });

  return null;
}

function StepNode({
  step,
  index,
  progressRef,
  geos,
}: {
  step: (typeof STEP_DATA)[0];
  index: number;
  progressRef: React.MutableRefObject<number>;
  geos: any;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const idealP = index / 5; // 0, 0.2, 0.4, 0.6, 0.8, 1.0

  useFrame(({ clock }) => {
    const p = progressRef.current;
    const dist = Math.abs(p - idealP);
    const activity = Math.max(0, 1 - dist * 4);
    const t = clock.getElapsedTime();

    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.3;
      coreRef.current.rotation.y = t * 0.2;
      const s = 0.7 + activity * 0.6;
      coreRef.current.scale.setScalar(s);
      const mat = coreRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1 + activity * 3.5;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.15;
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.3) * 0.1;
    }

    if (groupRef.current) {
      const scale = 0.85 + activity * 0.15;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, scale, 0.08)
      );
    }
  });

  return (
    <group ref={groupRef} position={step.pos}>
      <mesh ref={coreRef} geometry={geos.core}>
        <meshStandardMaterial
          color={step.color}
          emissive={step.emissive}
          emissiveIntensity={2}
          roughness={0.15}
          metalness={0.5}
          toneMapped={false}
        />
      </mesh>

      <Billboard follow lockX={false} lockY={false} lockZ={false}>
        <Text
          position={[0, 0, 0.55]}
          fontSize={0.55}
          fontWeight={700}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor={step.emissive}
          fillOpacity={0.9}
        >
          {String(index + 1)}
          <meshStandardMaterial
            color="#ffffff"
            emissive={step.color}
            emissiveIntensity={1.5}
            toneMapped={false}
            transparent
            opacity={0.95}
          />
        </Text>
      </Billboard>

      <mesh geometry={geos.shell}>
        <meshStandardMaterial
          color={step.color}
          transparent
          opacity={0.08}
          roughness={0.1}
          metalness={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} geometry={geos.ring1}>
        <meshStandardMaterial
          color={step.color}
          emissive={step.emissive}
          emissiveIntensity={1.5}
          metalness={1}
          roughness={0.1}
          toneMapped={false}
        />
      </mesh>

      <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.2}>
        <mesh rotation={[Math.PI / 3.5, Math.PI / 5, 0]} geometry={geos.ring2}>
          <meshStandardMaterial
            color="#e3d5ff"
            emissive={step.emissive}
            emissiveIntensity={0.6}
            metalness={1}
            roughness={0.2}
            transparent
            opacity={0.5}
          />
        </mesh>
      </Float>

      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        const r = 2 + (i % 2) * 0.3;
        return (
          <Float key={i} speed={1 + (i % 3) * 0.2} rotationIntensity={0.8} floatIntensity={0.8}>
            <mesh position={[Math.cos(a) * r, Math.sin(a * 1.3) * 0.5, Math.sin(a) * r]}>
              <icosahedronGeometry args={[0.06 + (i % 3) * 0.02, 0]} />
              <meshStandardMaterial
                color="#dcefff"
                emissive={step.emissive}
                emissiveIntensity={0.8}
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
          </Float>
        );
      })}

      <pointLight color={step.color} intensity={5} distance={10} decay={2} />

      <Html
        transform
        position={[0, 1.8, 0]}
        center
        distanceFactor={7}
        style={{ pointerEvents: "none" }}
      >
        <WorkflowCard step={step} />
      </Html>
    </group>
  );
}

function WorkflowCard({ step }: { step: (typeof STEP_DATA)[0] }) {
  const Icon = step.Icon;
  return (
    <div
      style={{
        width: 260,
        padding: "22px",
        background: "rgba(255,255,255,0.07)",
        backdropFilter: "blur(24px) saturate(150%)",
        WebkitBackdropFilter: "blur(24px) saturate(150%)",
        border: "1px solid rgba(255,255,255,0.14)",
        borderRadius: 20,
        color: "#fff",
        fontFamily: "'Inter', system-ui, sans-serif",
        userSelect: "none",
        boxShadow: `0 0 50px ${step.color}25, 0 8px 32px rgba(0,0,0,0.5)`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 14,
        }}
      >
        <span
          style={{
            fontSize: 10,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: step.color,
            fontWeight: 500,
          }}
        >
          Step {step.n}
        </span>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 12,
            background: `linear-gradient(135deg, ${step.color}30, ${step.emissive}20)`,
            border: `1px solid ${step.color}35`,
            display: "grid",
            placeItems: "center",
            boxShadow: `0 0 24px ${step.color}50`,
          }}
        >
          <Icon size={16} color={step.color} />
        </div>
      </div>
      <div
        style={{
          fontSize: 17,
          fontWeight: 600,
          letterSpacing: "-0.02em",
          lineHeight: 1.2,
          marginBottom: 6,
        }}
      >
        {step.t}
      </div>
      <div
        style={{
          fontSize: 12,
          lineHeight: 1.6,
          color: "rgba(255,255,255,0.55)",
        }}
      >
        {step.d}
      </div>
      <div
        style={{
          marginTop: 16,
          height: 1,
          width: 36,
          background: `linear-gradient(90deg, ${step.color}, ${step.emissive})`,
          borderRadius: 1,
        }}
      />
    </div>
  );
}

function ConnectingBeams() {
  const lines = useMemo(() => {
    return STEP_DATA.slice(0, -1).map((step, i) => {
      const from = new THREE.Vector3(...step.pos);
      const to = new THREE.Vector3(...STEP_DATA[i + 1].pos);
      const mid = new THREE.Vector3().lerpVectors(from, to, 0.5);
      mid.y += 1.5;
      const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
      const pts = curve.getPoints(60);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: new THREE.Color(step.color),
        transparent: true,
        opacity: 0.12,
      });
      return new THREE.Line(geo, mat);
    });
  }, []);

  return (
    <>
      {lines.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </>
  );
}

function GroundGrid({ geo }: { geo: THREE.BufferGeometry }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, -20]} geometry={geo}>
      <meshStandardMaterial
        color="#31323e"
        wireframe
        transparent
        opacity={0.05}
      />
    </mesh>
  );
}

function Atmosphere() {
  return (
    <>
      <fog attach="fog" args={["#13141c", 12, 40]} />
      <Sparkles
        count={280}
        scale={[20, 8, 60]}
        size={2}
        speed={0.2}
        color="#60519b"
        opacity={0.5}
      />
      <Sparkles
        count={120}
        scale={[18, 6, 50]}
        size={1.2}
        speed={0.12}
        color="#bfc0d1"
        opacity={0.35}
      />
      <Stars
        radius={80}
        depth={60}
        count={2800}
        factor={2}
        fade
        speed={0.4}
      />
    </>
  );
}

export default function HowItWorksScene({ progressRef }: SceneProps) {
  const dpr = useMemo<[number, number]>(() => [1, 1.2], []);

  const geos = useMemo(() => ({
    core: new THREE.IcosahedronGeometry(0.45, 1),
    shell: new THREE.IcosahedronGeometry(0.7, 2),
    ring1: new THREE.TorusGeometry(1.2, 0.01, 12, 64),
    ring2: new THREE.TorusGeometry(1.6, 0.006, 12, 48),
    grid: new THREE.PlaneGeometry(40, 80, 20, 40),
  }), []);

  return (
    <Canvas
      dpr={dpr}
      gl={{ 
        antialias: false,
        powerPreference: "high-performance", 
        alpha: false,
        stencil: false,
        depth: true
      }}
      camera={{ position: [-1, 1.5, 4], fov: 55, near: 0.1, far: 200 }}
    >
      <color attach="background" args={["#13141c"]} />
      <CameraRig progressRef={progressRef} />

      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 8, 3]} intensity={0.4} color="#ffffff" />
      <pointLight position={[-3, 4, -4]} intensity={2} color="#60519b" distance={15} />
      <pointLight position={[3, 4, -12]} intensity={2} color="#bfc0d1" distance={15} />
      <pointLight position={[-3, 4, -20]} intensity={2} color="#a89cf0" distance={15} />
      
      <Suspense fallback={null}>
        {STEP_DATA.map((step, i) => (
          <StepNode key={step.n} step={step} index={i} progressRef={progressRef} geos={geos} />
        ))}
        <ConnectingBeams />
        <GroundGrid geo={geos.grid} />
        <Atmosphere />
        <Environment preset="night" />

        <EffectComposer enableNormalPass={false} multisampling={0}>
          <Bloom
            intensity={1.0}
            luminanceThreshold={0.85}
            luminanceSmoothing={0.2}
            mipmapBlur
          />
          <DepthOfField
            focusDistance={0.025}
            focalLength={0.04}
            bokehScale={2.5}
          />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
