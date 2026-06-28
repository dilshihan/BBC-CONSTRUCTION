import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function ParticleField() {
  const points = useRef();
  const count = 180;

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 30;
      const z = (Math.random() - 0.5) * 20 - 5;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const isGold = Math.random() > 0.75;
      const isCyan = !isGold && Math.random() > 0.6;
      // Gold: #D4AF37 | Cyan: #06B6D4 | Muted slate: #64748B
      colors[i * 3] = isGold ? 0.831 : isCyan ? 0.024 : 0.392;
      colors[i * 3 + 1] = isGold ? 0.686 : isCyan ? 0.714 : 0.455;
      colors[i * 3 + 2] = isGold ? 0.216 : isCyan ? 0.831 : 0.545;
    }

    return [positions, colors];
  }, []);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.015;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.05;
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
        size={0.06}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

function WireframeShape({ position, rotation, scale, color }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = rotation[0] + state.clock.elapsedTime * 0.08;
      groupRef.current.rotation.y = rotation[1] + state.clock.elapsedTime * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.25} />
      </mesh>
      <mesh scale={0.6}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

function Scene() {
  const shapes = useMemo(
    () => [
      { position: [-7, 3, -6], rotation: [0.2, 0.3, 0], scale: 1.2, color: "#D4AF37" },
      { position: [8, -2, -8], rotation: [0.1, -0.2, 0], scale: 1.5, color: "#06B6D4" },
      { position: [-4, -4, -4], rotation: [0.3, 0.1, 0], scale: 1, color: "#64748B" },
      { position: [5, 4, -7], rotation: [-0.2, 0.2, 0], scale: 1.3, color: "#D4AF37" },
    ],
    []
  );

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={0.9} color="#D4AF37" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#06B6D4" />

      {shapes.map((shape, i) => (
        <WireframeShape key={i} {...shape} />
      ))}

      <ParticleField />

      {/* Soft gradient fog */}
      <fog attach="fog" args={["#070B12", 15, 35]} />
    </>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
