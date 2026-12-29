import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** Flowing golden hair strands: tube geometries around a shared S-curve. */
function Strands({ count, animate }: { count: number; animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const viewport = useThree((s) => s.viewport);

  const geometries = useMemo(() => Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2, spread = 0.25 + ((i * 7) % count) / count;
    const points = Array.from({ length: 7 }, (_, j) => {
      const t = j / 6, twist = a + t * 3.6, r = spread * (0.35 + Math.sin(t * Math.PI) * 0.8 + t * 0.6);
      return new THREE.Vector3(
        Math.cos(twist) * r + Math.sin(t * Math.PI * 1.7) * 0.9,
        2.9 - t * 5.8,
        Math.sin(twist) * r,
      );
    });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 80, 0.006 + (i % 4) * 0.004, 5, false);
  }), [count]);
  useEffect(() => () => geometries.forEach((g) => g.dispose()), [geometries]);

  const particles = useMemo(() => {
    const p = new Float32Array(count * 9);
    for (let i = 0; i < p.length; i += 3) p.set([(Math.random() - 0.5) * 9, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 3], i);
    return p;
  }, [count]);

  useEffect(() => {
    const on = (e: PointerEvent) => (mouse.current = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 });
    addEventListener("pointermove", on, { passive: true });
    return () => removeEventListener("pointermove", on);
  }, []);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g || !animate) return;
    const scroll = Math.min(scrollY / innerHeight, 1);
    g.rotation.y += (clock.elapsedTime * 0.15 + mouse.current.x * 0.8 + scroll * 2 - g.rotation.y) * 0.05;
    g.rotation.x += (mouse.current.y * 0.3 - g.rotation.x) * 0.05;
    g.rotation.z = scroll * 0.5;
    g.scale.setScalar(1 + scroll * 0.25);
  });

  return (
    <group position={[viewport.width > 6 ? viewport.width * 0.2 : 0.4, 0, 0]}>
      <mesh position={[0, 0.4, -1.8]}>
        <torusGeometry args={[2.1, 0.015, 8, 96]} />
        <meshBasicMaterial color="#FFC900" />
      </mesh>
      <group ref={group}>
        {geometries.map((g, i) => (
          <mesh key={i} geometry={g}>
            <meshStandardMaterial color={i % 6 === 0 ? "#F5F3EF" : "#FFC900"} metalness={0.55} roughness={0.3}
              emissive="#FFC900" emissiveIntensity={0.12} />
          </mesh>
        ))}
      </group>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[particles, 3]} /></bufferGeometry>
        <pointsMaterial color="#FFC900" size={0.025} transparent opacity={0.6} />
      </points>
    </group>
  );
}

export default function Sculpture({ lite, active, still }: { lite: boolean; active: boolean; still: boolean }) {
  return (
    <Canvas aria-hidden dpr={lite ? 1 : [1, 1.5]} frameloop={still ? "demand" : active ? "always" : "never"}
      camera={{ position: [0, 0, 7], fov: 45 }} gl={{ antialias: !lite, alpha: true }}
      style={{ pointerEvents: "none" }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={2.5} color="#F5F3EF" />
      <pointLight position={[-3, -1, 2]} intensity={25} color="#FFC900" />
      <Strands count={lite ? 22 : 56} animate={active && !still} />
    </Canvas>
  );
}
