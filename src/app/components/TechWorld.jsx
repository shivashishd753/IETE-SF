"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Stars } from "@react-three/drei";
import * as THREE from "three";

/* ─── INFINITE GRID — scrolling ground ─── */
function InfiniteGrid({ speed }) {
  const ref = useRef();

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.position.z += speed * delta;
      if (ref.current.position.z > 20) ref.current.position.z -= 20;
    }
  });

  return (
    <group ref={ref}>
      {[0, -20, -40, -60].map((z, i) => (
        <gridHelper
          key={i}
          args={[200, 60, "#1e3a5f", "#0f2440"]}
          position={[0, -2, z]}
          material-opacity={0.18}
          material-transparent
        />
      ))}
    </group>
  );
}

/* ─── NEON ROAD LINES ─── */
function NeonRoad({ speed }) {
  const leftRef = useRef();
  const rightRef = useRef();
  const dashesRef = useRef();

  const roadMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#0ea5e9"),
        transparent: true,
        opacity: 0.45,
      }),
    []
  );

  useFrame((_, delta) => {
    [leftRef, rightRef].forEach((ref) => {
      if (ref.current) {
        ref.current.position.z += speed * delta;
        if (ref.current.position.z > 10) ref.current.position.z -= 200;
      }
    });
    if (dashesRef.current) {
      dashesRef.current.position.z += speed * delta;
      if (dashesRef.current.position.z > 10) dashesRef.current.position.z -= 10;
    }
  });

  return (
    <group>
      <mesh position={[0, -1.99, -86]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 172]} />
        <meshStandardMaterial color="#0b1223" metalness={0.05} roughness={0.88} />
      </mesh>
      <group ref={dashesRef}>
        {[-1.16, 1.16].map((x) => (
          <group key={x}>
            {Array.from({ length: 18 }, (_, i) => (
              <mesh key={i} position={[x, -1.975, 8 - i * 10]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.075, 4.2]} />
                <meshBasicMaterial color="#67e8f9" transparent opacity={0.68} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
      <mesh ref={leftRef} position={[-3.5, -1.98, -100]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.06, 200]} />
        <primitive object={roadMat} attach="material" />
      </mesh>
      <mesh ref={rightRef} position={[3.5, -1.98, -100]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.06, 200]} />
        <primitive object={roadMat.clone()} attach="material" />
      </mesh>
    </group>
  );
}

/* ─── SIMPLE ROBOT ─── */
function Robot({ position, color = "#0ea5e9", scale = 1 }) {
  const ref = useRef();
  const baseY = position[1];

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = baseY + Math.sin(clock.elapsedTime * 1.2 + position[0]) * 0.25;
      ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.4 + position[2]) * 0.2;
    }
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[0.7, 0.9, 0.5]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 1.45, 0]}>
        <boxGeometry args={[0.55, 0.45, 0.45]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-0.13, 1.5, 0.24]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
      <mesh position={[0.13, 1.5, 0.24]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
      <mesh position={[0, 1.78, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.3, 4]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 1.98, 0]}>
        <sphereGeometry args={[0.045, 6, 6]} />
        <meshBasicMaterial color="#f43f5e" />
      </mesh>
    </group>
  );
}

function TechGlyph({ type }) {
  const common = {
    viewBox: "0 0 100 100",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (type === "iot") return (
    <svg {...common}>
      <circle cx="50" cy="50" r="13" />
      <circle cx="50" cy="50" r="4" fill="currentColor" />
      <path d="M50 37V22m13 28h15M50 63v15M37 50H22" />
      <circle cx="50" cy="19" r="4" /><circle cx="81" cy="50" r="4" />
      <circle cx="50" cy="81" r="4" /><circle cx="19" cy="50" r="4" />
      <g className="tech-glyph-detail">
        <path d="M34 31a23 23 0 0 1 32 0M28 25a31 31 0 0 1 44 0M66 69a23 23 0 0 1-32 0" />
        <circle cx="50" cy="50" r="28" strokeDasharray="1 5" />
      </g>
    </svg>
  );

  if (type === "ai-ml") return (
    <svg {...common}>
      <path d="M50 18c-17 0-29 12-29 29 0 10 5 18 14 23v10h30V70c9-5 14-13 14-23 0-17-12-29-29-29Z" />
      <path d="M50 31v34m-13-19 13 9 13-13m-24 24 11-7 11 7" />
      <circle cx="50" cy="31" r="3" fill="currentColor" /><circle cx="37" cy="46" r="3" fill="currentColor" />
      <circle cx="63" cy="42" r="3" fill="currentColor" />
      <g className="tech-glyph-detail">
        <circle cx="50" cy="56" r="3" fill="currentColor" /><circle cx="39" cy="65" r="3" fill="currentColor" />
        <circle cx="61" cy="65" r="3" fill="currentColor" /><path d="M39 80h22m-18 7h14" />
        <circle cx="50" cy="50" r="37" strokeDasharray="1 6" />
      </g>
    </svg>
  );

  if (type === "embedded") return (
    <svg {...common}>
      <rect x="28" y="28" width="44" height="44" rx="7" />
      <rect x="40" y="40" width="20" height="20" rx="2" />
      <path d="M39 14v14m22-14v14M39 72v14m22-14v14M14 39h14m-14 22h14m44-22h14M72 61h14" />
      <circle cx="50" cy="50" r="3" fill="currentColor" />
      <g className="tech-glyph-detail">
        <path d="M32 50h8m20 0h8M50 32v8m0 20v8M34 34l6 6m20 20 6 6m0-32-6 6M40 60l-6 6" />
        <circle cx="50" cy="50" r="15" strokeDasharray="1 4" />
      </g>
    </svg>
  );

  if (type === "web-dev") return (
    <svg {...common}>
      <path d="M37 31 19 50l18 19m26-38 18 19-18 19M57 25 43 75" />
      <g className="tech-glyph-detail">
        <rect x="12" y="17" width="76" height="66" rx="8" />
        <path d="M12 31h76m-64-7h1m8 0h1m8 0h1" />
        <path d="M29 43 23 50l6 7m42-14 6 7-6 7m-20-18-8 26" />
      </g>
    </svg>
  );

  if (type === "graphics-design") return (
    <svg {...common}>
      <path d="m25 69 5-17 34-34 18 18-34 34-17 5z" />
      <path d="m59 25 18 18M30 52l18 18" />
      <g className="tech-glyph-detail">
        <circle cx="29" cy="29" r="8" /><rect x="63" y="63" width="17" height="17" rx="3" />
        <path d="M21 80h31M17 44h12" />
        <circle cx="50" cy="50" r="39" strokeDasharray="1 6" />
      </g>
    </svg>
  );

  return (
    <svg {...common}>
      <rect x="16" y="22" width="68" height="56" rx="7" />
      <path d="m34 41 11 9-11 9m20 0h13" />
      <g className="tech-glyph-detail">
        <path d="M16 34h68m-57-6h1m8 0h1m8 0h1M28 69h44" />
        <path d="m58 43 6 7-6 7m-12-7h18" />
        <circle cx="72" cy="69" r="2" fill="currentColor" />
      </g>
    </svg>
  );
}

function FloatingTechGlyph({ position, type, scale = 1, speed, delay = 0, glyphPortal }) {
  const ref = useRef();
  const detailRef = useRef();
  const { camera, size } = useThree();
  const baseY = position[1];

  const details = {
    iot: ["IoT", "Sensors · devices · connectivity"],
    "ai-ml": ["AI / ML", "Models · data · intelligence"],
    embedded: ["Embedded Systems", "Hardware · firmware · control"],
    "web-dev": ["Web Development", "Interfaces · APIs · experiences"],
    "graphics-design": ["Graphics Design", "Visuals · illustration · branding"],
    cp: ["CP", "Algorithms · data structures · problem solving"],
  }[type];

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    ref.current.position.x = position[0] * (size.width / size.height / 1.2);
    ref.current.position.z += speed * 0.12 * delta;
    if (ref.current.position.z > 8) ref.current.position.z = -78 - delay;
    ref.current.position.y = baseY + Math.sin(clock.elapsedTime * 1.1 + delay) * 0.22;
    ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.55 + delay) * 0.07;
    if (detailRef.current) {
      const distance = ref.current.position.distanceTo(camera.position);
      const detail = 1 - THREE.MathUtils.smoothstep(distance, 22, 58);
      detailRef.current.style.setProperty("--detail-opacity", detail.toFixed(3));
    }
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <Html portal={glyphPortal} center transform distanceFactor={18} sprite>
        <div
          ref={detailRef}
          className="road-glyph-wrap"
          role="group"
          tabIndex={0}
          aria-label={`${details[0]}. Hover for details.`}
        >
          <svg className="road-glyph-halo" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="49" />
            <circle cx="60" cy="60" r="39" />
            <path d="M60 3v10m57 47h-10M60 117v-10M3 60h10" />
          </svg>
          <div className="road-glyph-icon"><TechGlyph type={type} /></div>
          <span className="road-glyph-tooltip">
            <b>{details[0]}</b>
            <small>{details[1]}</small>
          </span>
        </div>
      </Html>
    </group>
  );
}

/* ─── TECH TOWER ─── */
function TechTower({ position, height = 4, color = "#0c2440" }) {
  const rows = Math.floor(height / 0.9);

  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[1.2, height, 1.2]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.25} />
      </mesh>
      {Array.from({ length: rows }).map((_, i) => (
        <mesh key={i} position={[0.61, 0.6 + i * 0.9, 0]}>
          <planeGeometry args={[0.01, 0.25]} />
          <meshBasicMaterial color={i % 2 === 0 ? "#0ea5e9" : "#22d3ee"} />
        </mesh>
      ))}
      <pointLight position={[0, height + 0.5, 0]} color="#0ea5e9" intensity={1.5} distance={5} />
    </group>
  );
}

/* ─── DATA PARTICLES ─── */
function DataParticles({ count = 150, speed }) {
  const ref = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#22d3ee"),
      new THREE.Color("#0ea5e9"),
      new THREE.Color("#38bdf8"),
    ];
    const sample = (index, channel) => {
      const value = Math.sin((index + 1) * 127.1 + (channel + 1) * 311.7) * 43758.5453;
      return value - Math.floor(value);
    };
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (sample(i, 0) - 0.5) * 50;
      pos[i * 3 + 1] = sample(i, 1) * 15 - 1;
      pos[i * 3 + 2] = sample(i, 2) * -100;
      const c = palette[Math.floor(sample(i, 3) * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 2] += speed * delta;
      if (arr[i * 3 + 2] > 10) {
        arr[i * 3 + 2] = -100;
        arr[i * 3] = (Math.random() - 0.5) * 50;
        arr[i * 3 + 1] = Math.random() * 15 - 1;
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} count={count} />
      </bufferGeometry>
      <pointsMaterial size={0.1} vertexColors transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* ─── CAMERA RIG — smooth drop + drive ─── */
// useFrame is the R3F animation boundary; camera mutation here is intentional.
/* eslint-disable react-hooks/immutability */
function CameraRig() {
  const { camera } = useThree();
  const startTime = useRef(null);

  useFrame(({ clock }) => {
    if (startTime.current === null) startTime.current = clock.elapsedTime;
    const elapsed = clock.elapsedTime - startTime.current;
    const dropPhase = THREE.MathUtils.clamp((elapsed - 0.4) / 2.2, 0, 1);
    if (dropPhase < 1) {
      const t = 1 - Math.pow(1 - dropPhase, 3); // ease-out cubic
      camera.position.y = THREE.MathUtils.lerp(25, 3, t);
      camera.rotation.x = THREE.MathUtils.lerp(-Math.PI / 2, -0.12, t);
    } else {
      camera.position.y = 3 + Math.sin(clock.elapsedTime * 0.8) * 0.1;
      camera.rotation.x = -0.12;
    }
    camera.position.z = 5;
    camera.position.x = Math.sin(clock.elapsedTime * 0.25) * 0.3;
  });

  return null;
}
/* eslint-enable react-hooks/immutability */

/* ─── SCENE ─── */
function Scene({ speed, glyphPortal }) {
  return (
    <>
      <CameraRig />

      <ambientLight intensity={0.12} />
      <directionalLight position={[8, 15, 5]} intensity={0.25} color="#93c5fd" />
      <fog attach="fog" args={["#070B18", 20, 70]} />

      <Stars radius={100} depth={60} count={2000} factor={2.5} saturation={0.2} fade speed={0.3} />

      <InfiniteGrid speed={speed} />
      <NeonRoad speed={speed} />
      <DataParticles count={180} speed={speed} />

      {/* Floating SVG technology markers travel along both shoulders of the road. */}
      <FloatingTechGlyph key="iot-near" position={[-9, 2, -14]} type="iot" speed={speed} delay={0} glyphPortal={glyphPortal} />
      <FloatingTechGlyph key="ai-ml-mid" position={[12, 5, -24]} type="ai-ml" speed={speed} delay={8} glyphPortal={glyphPortal} />
      <FloatingTechGlyph key="embedded-mid" position={[-17, 1.4, -35]} type="embedded" speed={speed} delay={16} glyphPortal={glyphPortal} />
      <FloatingTechGlyph key="web-dev-far" position={[21, 7, -46]} type="web-dev" speed={speed} delay={24} glyphPortal={glyphPortal} />
      <FloatingTechGlyph key="graphics-design-far" position={[-26, 2, -58]} type="graphics-design" speed={speed} delay={32} glyphPortal={glyphPortal} />
      <FloatingTechGlyph key="cp-horizon" position={[30, 6, -68]} type="cp" speed={speed} delay={40} glyphPortal={glyphPortal} />

      {/* Robots */}
      <Robot position={[-6, -1, -12]} color="#0ea5e9" scale={1} />
      <Robot position={[7, -1, -22]} color="#06b6d4" scale={0.9} />
      <Robot position={[-8, -1, -35]} color="#38bdf8" scale={1.1} />
      <Robot position={[9, -1, -48]} color="#0284c7" scale={0.85} />
      <Robot position={[-7, -1, -62]} color="#22d3ee" scale={1} />

      {/* Towers */}
      <TechTower position={[-11, -2, -18]} height={5} color="#0a1e33" />
      <TechTower position={[12, -2, -28]} height={7} color="#0c2440" />
      <TechTower position={[-13, -2, -42]} height={4} color="#091a2e" />
      <TechTower position={[14, -2, -55]} height={8} color="#0b2238" />
      <TechTower position={[-12, -2, -68]} height={6} color="#0a1f34" />
      <TechTower position={[11, -2, -78]} height={5} color="#0c2640" />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.01, -40]}>
        <planeGeometry args={[200, 160]} />
        <meshStandardMaterial color="#080d1a" metalness={0.05} roughness={0.9} transparent opacity={0.78} />
      </mesh>
    </>
  );
}

/* ─── MAIN EXPORT ─── */
export default function TechWorld() {
  const glyphPortal = useMemo(() => ({
    current: typeof document === "undefined"
      ? null
      : document.getElementById("iete-road-glyph-portal"),
  }), []);
  const speed = 10;

  if (!glyphPortal.current) return null;

  return (
    <div className="techworld-canvas-wrap">
      <Canvas
        camera={{ position: [0, 25, 5], fov: 60, near: 0.1, far: 150 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
      >
        <Scene speed={speed} glyphPortal={glyphPortal} />
      </Canvas>
    </div>
  );
}
