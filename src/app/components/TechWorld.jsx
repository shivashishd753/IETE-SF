"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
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
      <gridHelper
        args={[200, 60, "#285275", "#143252"]}
        position={[0, -2, 0]}
        material-opacity={0.22}
        material-transparent
      />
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
        color: new THREE.Color("#4e9fb4"),
        transparent: true,
        opacity: 0.48,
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
      <mesh position={[0, -2.04, -86]}>
        <boxGeometry args={[9, 0.1, 172]} />
        <meshStandardMaterial color="#101d31" metalness={0.16} roughness={0.62} />
      </mesh>
      <group ref={dashesRef}>
        {[-1.16, 1.16].map((x) => (
          <group key={x}>
            {Array.from({ length: 18 }, (_, i) => (
              <mesh key={i} position={[x, -1.975, 8 - i * 10]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.07, 4]} />
                <meshBasicMaterial color="#96cfd3" transparent opacity={Math.max(0.2, 0.62 - i * 0.022)} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
      <mesh ref={leftRef} position={[-4.32, -1.975, -100]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.055, 200]} />
        <primitive object={roadMat} attach="material" />
      </mesh>
      <mesh ref={rightRef} position={[4.32, -1.975, -100]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.055, 200]} />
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
      const phase = position[0] * 0.5 + position[2] * 0.08;
      ref.current.position.y = baseY + Math.sin(clock.elapsedTime * 0.8 + phase) * 0.075;
      ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.25 + phase) * 0.12;
      ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.35 + phase) * 0.018;
    }
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[0.7, 0.9, 0.5]} />
        <meshStandardMaterial color={color} metalness={0.42} roughness={0.42} />
      </mesh>
      <mesh position={[0, 1.45, 0]}>
        <boxGeometry args={[0.55, 0.45, 0.45]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.38} />
      </mesh>
      <mesh position={[-0.13, 1.5, 0.24]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshBasicMaterial color="#a5eaf0" />
      </mesh>
      <mesh position={[0.13, 1.5, 0.24]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshBasicMaterial color="#a5eaf0" />
      </mesh>
      <mesh position={[0, 1.78, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.3, 4]} />
        <meshStandardMaterial color="#7cabb7" metalness={0.55} roughness={0.34} />
      </mesh>
      <mesh position={[0, 1.98, 0]}>
        <sphereGeometry args={[0.045, 6, 6]} />
        <meshBasicMaterial color="#55c5d1" />
      </mesh>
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
      <meshStandardMaterial color={color} metalness={0.55} roughness={0.42} />
      </mesh>
      {Array.from({ length: rows }).map((_, i) => (
        <mesh key={i} position={[0.61, 0.6 + i * 0.9, 0]}>
          <planeGeometry args={[0.01, 0.25]} />
          <meshBasicMaterial color="#4e9fb4" transparent opacity={0.68} />
        </mesh>
      ))}
      <pointLight position={[0, height + 0.5, 0]} color="#2b9fb3" intensity={0.6} distance={4.5} />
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
      new THREE.Color("#4ab7c2"),
      new THREE.Color("#3489ad"),
      new THREE.Color("#709fb8"),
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
        const sample = (channel) => {
          const seed = Math.sin((i + 1) * 127.1 + (channel + 1) * 311.7) * 43758.5453;
          return seed - Math.floor(seed);
        };
        arr[i * 3] = (sample(0) - 0.5) * 50;
        arr[i * 3 + 1] = sample(1) * 15 - 1;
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
      <pointsMaterial size={0.075} vertexColors transparent opacity={0.48} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* ─── CAMERA RIG — smooth drop + drive ─── */
// useFrame is the R3F animation boundary; camera mutation here is intentional.
/* eslint-disable react-hooks/immutability */
function CameraRig() {
  const { camera, pointer } = useThree();
  const startTime = useRef(null);

  useFrame(({ clock }, delta) => {
    if (startTime.current === null) startTime.current = clock.elapsedTime;
    const elapsed = clock.elapsedTime - startTime.current;
    const dropPhase = THREE.MathUtils.clamp((elapsed - 0.4) / 2.2, 0, 1);
    if (dropPhase < 1) {
      const t = 1 - Math.pow(1 - dropPhase, 3); // ease-out cubic
      camera.position.y = THREE.MathUtils.lerp(25, 3, t);
      camera.rotation.x = THREE.MathUtils.lerp(-Math.PI / 2, -0.12, t);
    } else {
      const smooth = 1 - Math.exp(-delta * 1.8);
      const targetY = 3 + pointer.y * 0.12 + Math.sin(clock.elapsedTime * 0.35) * 0.045;
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, smooth);
      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        pointer.x * 0.28 + Math.sin(clock.elapsedTime * 0.18) * 0.1,
        smooth
      );
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5 + Math.sin(clock.elapsedTime * 0.22) * 0.06, smooth);
      camera.rotation.y = THREE.MathUtils.lerp(camera.rotation.y, -pointer.x * 0.025, smooth);
      camera.rotation.x = -0.12;
    }
  });

  return null;
}
/* eslint-enable react-hooks/immutability */

/* ─── SCENE ─── */
function Scene({ speed }) {
  return (
    <>
      <CameraRig />

      <ambientLight intensity={0.18} />
      <directionalLight position={[8, 15, 5]} intensity={0.55} color="#b3d4df" />
      <fog attach="fog" args={["#070B18", 20, 70]} />

      <Stars radius={100} depth={60} count={1500} factor={1.9} saturation={0.12} fade speed={0.16} />

      <InfiniteGrid speed={speed} />
      <NeonRoad speed={speed} />
      <DataParticles count={140} speed={speed} />
      {/* Robots */}
      <Robot position={[-6, -1, -12]} color="#167b99" scale={1} />
      <Robot position={[7, -1, -22]} color="#1b718c" scale={0.9} />
      <Robot position={[-8, -1, -35]} color="#286f91" scale={1.1} />
      <Robot position={[9, -1, -48]} color="#216a83" scale={0.85} />
      <Robot position={[-7, -1, -62]} color="#257f91" scale={1} />

      {/* Towers */}
      <TechTower position={[-11, -2, -18]} height={5} color="#0a1e33" />
      <TechTower position={[12, -2, -28]} height={7} color="#0c2440" />
      <TechTower position={[-13, -2, -42]} height={4} color="#091a2e" />
      <TechTower position={[14, -2, -55]} height={8} color="#0b2238" />
      <TechTower position={[-12, -2, -68]} height={6} color="#0a1f34" />
      <TechTower position={[11, -2, -78]} height={5} color="#0c2640" />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.12, -40]}>
        <planeGeometry args={[200, 160]} />
        <meshStandardMaterial color="#080f1d" metalness={0.08} roughness={0.72} transparent opacity={0.7} />
      </mesh>
    </>
  );
}

/* ─── MAIN EXPORT ─── */

export default function TechWorld() {
  const speed = 12;

  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const updateDevice = () => {
      setIsMobile(mediaQuery.matches);
    };

    updateDevice();
    mediaQuery.addEventListener("change", updateDevice);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "100px" }
    );

    const element = containerRef.current;

    if (element) observer.observe(element);

    return () => {
      mediaQuery.removeEventListener("change", updateDevice);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="techworld-canvas-wrap">
      <Canvas
        camera={{ position: [0, 25, 5], fov: 60, near: 0.1, far: 150 }}
        gl={{ antialias: true, alpha: true }}
        dpr={isMobile ? 1 : [1, 1.5]}
        frameloop={isVisible ? "always" : "never"}
        style={{ background: "transparent" }}
      >
        <Scene speed={speed} />
      </Canvas>
    </div>
  );
}
