import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 84;
    const values = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const radius = 1.8 + Math.random() * 2.5;
      const angle = Math.random() * Math.PI * 2;
      values[index * 3] = Math.cos(angle) * radius;
      values[index * 3 + 1] = (Math.random() - 0.5) * 3.2;
      values[index * 3 + 2] = Math.sin(angle) * radius * 0.42;
    }
    return values;
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.035;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#dff8ff"
        size={0.035}
        transparent
        opacity={0.42}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

const signalColors = [
  { core: "#4dd9ff", rim: "#76e4ff", accent: "#a78bfa" },
  { core: "#a78bfa", rim: "#d0c4ff", accent: "#4dd9ff" },
  { core: "#f6b453", rim: "#ffe1a6", accent: "#61e4bd" },
];

function SignalObject({ activeSignalIndex }: { activeSignalIndex: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const colors = signalColors[activeSignalIndex] ?? signalColors[1];

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = elapsed * (0.1 + activeSignalIndex * 0.025);
      groupRef.current.rotation.x = Math.sin(elapsed * 0.2) * 0.08;
    }
    if (orbRef.current) {
      const scale = 1 + Math.sin(elapsed * 1.45) * 0.035;
      orbRef.current.scale.setScalar(scale);
    }
    if (shellRef.current) {
      const scale = 1.06 + Math.sin(elapsed * 0.92) * 0.018;
      shellRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={orbRef}>
        <sphereGeometry args={[1.05, 48, 48]} />
        <meshStandardMaterial
          color={colors.core}
          emissive={colors.core}
          emissiveIntensity={1.38}
          metalness={0.18}
          roughness={0.24}
          transparent
          opacity={0.82}
        />
      </mesh>

      <mesh ref={shellRef}>
        <sphereGeometry args={[1.2, 48, 48]} />
        <meshStandardMaterial
          color={colors.rim}
          emissive={colors.accent}
          emissiveIntensity={0.18}
          metalness={0.04}
          roughness={0.08}
          transparent
          opacity={0.12}
          wireframe
        />
      </mesh>

      {[1.55, 2.08, 2.62].map((radius, index) => (
        <mesh key={radius} rotation={[Math.PI / 2 + index * 0.12, 0, index * 0.42]}>
          <torusGeometry args={[radius, 0.012, 10, 160]} />
          <meshBasicMaterial
            color={index === activeSignalIndex ? colors.rim : index === 2 ? "#f6b453" : "#7ddfff"}
            transparent
            opacity={index === activeSignalIndex ? 0.58 : 0.3 - index * 0.04}
          />
        </mesh>
      ))}

      <mesh rotation={[0.55, 0.2, 0.7]}>
        <torusGeometry args={[1.86, 0.008, 8, 140]} />
        <meshBasicMaterial color={colors.accent} transparent opacity={0.42} />
      </mesh>

      <mesh position={[0, 0, 0.03]} rotation={[0, 0, -0.42 + activeSignalIndex * 0.42]}>
        <boxGeometry args={[2.65, 0.018, 0.018]} />
        <meshBasicMaterial color={colors.rim} transparent opacity={0.46} />
      </mesh>
    </group>
  );
}

export default function ThreeSignalScene({ activeSignalIndex = 1 }: { activeSignalIndex?: number }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.72} />
        <pointLight position={[3, 3, 4]} intensity={4.8} color="#4dd9ff" />
        <pointLight position={[-3, -2, 3]} intensity={2.4} color="#f6b453" />
        <SignalObject activeSignalIndex={activeSignalIndex} />
        <ParticleField />
      </Canvas>
      <div className="pointer-events-none absolute inset-[14%] rounded-full bg-signal/15 blur-3xl" />
    </div>
  );
}
