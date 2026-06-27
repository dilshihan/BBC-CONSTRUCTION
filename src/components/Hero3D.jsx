import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function FloatingBeam({ position, rotation, scale, color }) {
  const meshRef = useRef();

  return (
    <Float
      speed={2}
      rotationIntensity={0.3}
      floatIntensity={0.5}
      position={position}
    >
      <mesh ref={meshRef} rotation={rotation} scale={scale}>
        <boxGeometry args={[4, 0.3, 0.3]} />
        <meshStandardMaterial
          color={color}
          metalness={0.7}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.15}
        />
      </mesh>
    </Float>
  );
}

function FloatingCube({ position, color }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.3} position={position}>
      <mesh ref={meshRef}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <MeshDistortMaterial
          color={color}
          metalness={0.6}
          roughness={0.3}
          distort={0.15}
          speed={2}
          emissive={color}
          emissiveIntensity={0.1}
        />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const points = useRef();
  const count = 300;

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;

      const isBrand = Math.random() > 0.7;
      colors[i * 3] = isBrand ? 1 : 0.6;
      colors[i * 3 + 1] = isBrand ? 0.62 : 0.7;
      colors[i * 3 + 2] = isBrand ? 0.11 : 0.8;
    }

    return [positions, colors];
  }, []);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.03;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function Scene() {
  const beams = useMemo(
    () => [
      { position: [-6, 3, -4], rotation: [0, 0.5, 0.3], scale: 1, color: "#FF9F1C" },
      { position: [7, -2, -6], rotation: [0.2, -0.4, 0], scale: 1.2, color: "#334155" },
      { position: [-4, -4, -3], rotation: [0.1, 0.3, -0.2], scale: 0.9, color: "#475569" },
      { position: [5, 4, -5], rotation: [-0.2, 0.2, 0.1], scale: 1.1, color: "#FF9F1C" },
      { position: [0, 6, -7], rotation: [0, 0, 0.4], scale: 1.3, color: "#1E293B" },
      { position: [-7, -1, -4], rotation: [0.3, -0.2, 0], scale: 0.8, color: "#64748B" },
    ],
    []
  );

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#FF9F1C" />
      <directionalLight position={[-10, -10, -5]} intensity={0.8} color="#3B82F6" />
      <pointLight position={[0, 0, 5]} intensity={1} color="#F3F4F6" />

      {beams.map((beam, i) => (
        <FloatingBeam key={i} {...beam} />
      ))}

      <FloatingCube position={[3, 2, -3]} color="#FF9F1C" />
      <FloatingCube position={[-5, -3, -2]} color="#334155" />
      <FloatingCube position={[6, -4, -4]} color="#475569" />

      <ParticleField />
      <Stars radius={50} depth={30} count={1000} factor={2} saturation={0} fade speed={0.5} />
    </>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <fog attach="fog" args={["#0B0F14", 12, 30]} />
        <Scene />
      </Canvas>
    </div>
  );
}
