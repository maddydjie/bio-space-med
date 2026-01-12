import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface HelixStrandProps {
  color: string;
  offset: number;
}

const HelixStrand = ({ color, offset }: HelixStrandProps) => {
  const groupRef = useRef<THREE.Group>(null);
  
  const spheres = useMemo(() => {
    const items = [];
    const count = 20;
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 4;
      const x = Math.cos(t + offset) * 1.2;
      const y = (i / count) * 8 - 4;
      const z = Math.sin(t + offset) * 1.2;
      items.push({ x, y, z, scale: 0.15 + Math.sin(t) * 0.05 });
    }
    return items;
  }, [offset]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {spheres.map((pos, i) => (
        <Sphere key={i} position={[pos.x, pos.y, pos.z]} args={[pos.scale, 16, 16]}>
          <MeshDistortMaterial
            color={color}
            transparent
            opacity={0.8}
            distort={0.2}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>
      ))}
    </group>
  );
};

const ConnectorBars = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  const bars = useMemo(() => {
    const items = [];
    const count = 10;
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 4;
      const y = (i / count) * 8 - 4;
      items.push({ y, rotation: t });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {bars.map((bar, i) => (
        <mesh key={i} position={[0, bar.y, 0]} rotation={[0, bar.rotation, 0]}>
          <boxGeometry args={[2.4, 0.03, 0.03]} />
          <meshStandardMaterial
            color="#8b5cf6"
            transparent
            opacity={0.6}
            emissive="#8b5cf6"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
};

const FloatingParticles = () => {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(100 * 3);
    for (let i = 0; i < 100; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      particlesRef.current.rotation.x = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={100}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#06b6d4"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#06b6d4" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.5}
        penumbra={1}
        intensity={1}
        color="#a855f7"
      />
      
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <HelixStrand color="#8b5cf6" offset={0} />
        <HelixStrand color="#06b6d4" offset={Math.PI} />
        <ConnectorBars />
      </Float>
      
      <FloatingParticles />
    </>
  );
};

const DNAHelix = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        style={{ background: 'transparent' }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
};

export default DNAHelix;
