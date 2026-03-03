import { Points, PointMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { useEditorStore } from "../../store/editorStore";

function Flowers() {
  const group = useRef();
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.getElapsedTime() * 0.25;
  });

  return (
    <group ref={group}>
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, -0.2, Math.sin(angle) * radius]}>
            <torusKnotGeometry args={[0.1, 0.03, 64, 8]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#ff7e7e" : "#ffd5e5"} roughness={0.5} metalness={0.2} />
          </mesh>
        );
      })}
    </group>
  );
}

function LightOrbs() {
  const group = useRef();
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.children.forEach((child, idx) => {
      child.position.y = 0.8 + Math.sin(t * 1.6 + idx) * 0.4;
    });
  });
  return (
    <group ref={group}>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[i - 2.5, 1, -1.4 + (i % 2) * 0.6]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial emissive={i % 2 ? "#ffd98e" : "#8ed6ff"} emissiveIntensity={1.6} color="#202020" />
        </mesh>
      ))}
    </group>
  );
}

function SparkParticles() {
  const ref = useRef();
  const points = useMemo(() => {
    const arr = new Float32Array(800 * 3);
    for (let i = 0; i < 800; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.03;
  });

  return (
    <Points ref={ref} positions={points} stride={3}>
      <PointMaterial transparent color="#ffffff" size={0.02} sizeAttenuation depthWrite={false} />
    </Points>
  );
}

export default function DecorativeElements() {
  const decorations = useEditorStore((s) => s.decorations);

  return (
    <group>
      {decorations.flowers && <Flowers />}
      {decorations.lights && <LightOrbs />}
      {decorations.particles && <SparkParticles />}
    </group>
  );
}
