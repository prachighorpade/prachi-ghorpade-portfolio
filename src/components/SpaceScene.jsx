import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const serviceNodes = [
  [0, 2.05, 0],
  [1.78, 1.05, 0.3],
  [1.78, -1.05, -0.3],
  [0, -2.05, 0.2],
  [-1.78, -1.05, -0.25],
  [-1.78, 1.05, 0.25],
];
const serviceColors = ["#00d4ff", "#ff7a3d", "#00d4ff", "#ff7a3d", "#00d4ff", "#ff7a3d"];

function StarField({ pointer }) {
  const field = useRef();
  const positions = useMemo(() => {
    const points = new Float32Array(500 * 3);
    for (let i = 0; i < points.length; i += 3) {
      points[i] = (Math.random() - 0.5) * 13;
      points[i + 1] = (Math.random() - 0.5) * 8;
      points[i + 2] = (Math.random() - 0.5) * 7 - 2;
    }
    return points;
  }, []);

  useFrame((_, delta) => {
    if (!field.current) return;
    field.current.rotation.z += delta * 0.003;
    field.current.position.x = THREE.MathUtils.damp(field.current.position.x, pointer.current.x * 0.18, 2, delta);
    field.current.position.y = THREE.MathUtils.damp(field.current.position.y, pointer.current.y * 0.12, 2, delta);
  });

  return (
    <points ref={field}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={positions.length / 3} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#a6c5d2" size={0.018} transparent opacity={0.62} sizeAttenuation />
    </points>
  );
}

function ServiceTopology({ pointer }) {
  const network = useRef();
  const hub = useRef();
  const light = useRef();
  const packets = useRef([]);
  const segments = useMemo(() => {
    const values = [];
    serviceNodes.forEach(([x, y, z], index) => {
      values.push(0, 0, 0, x, y, z);
      const next = serviceNodes[(index + 1) % serviceNodes.length];
      values.push(x, y, z, next[0], next[1], next[2]);
    });
    return new Float32Array(values);
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    if (network.current) {
      network.current.rotation.z = Math.sin(time * 0.18) * 0.035;
      network.current.rotation.y = Math.sin(time * 0.22) * 0.08 + pointer.current.x * 0.06;
    }
    if (hub.current) {
      const scale = 1 + Math.sin(time * 1.4) * 0.035;
      hub.current.scale.setScalar(scale);
    }
    if (light.current) {
      light.current.position.x = pointer.current.x * 2.7;
      light.current.position.y = pointer.current.y * 1.8;
    }
    packets.current.forEach((packet, index) => {
      if (!packet) return;
      const progress = (time * 0.16 + index / serviceNodes.length) % 1;
      const [x, y, z] = serviceNodes[index];
      packet.position.set(x * progress, y * progress, z * progress + 0.03);
      packet.material.opacity = Math.sin(progress * Math.PI) * 0.9;
    });
  });

  return (
    <group ref={network}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[segments, 3]} count={segments.length / 3} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color="#00a8cb" transparent opacity={0.35} />
      </lineSegments>
      <mesh rotation={[0.5, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.008, 6, 100]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[-0.55, 0.45, 0.5]}>
        <torusGeometry args={[2.3, 0.006, 6, 100]} />
        <meshBasicMaterial color="#ff7a3d" transparent opacity={0.22} />
      </mesh>
      <mesh ref={hub}>
        <icosahedronGeometry args={[0.48, 2]} />
        <meshStandardMaterial color="#12242d" metalness={0.78} roughness={0.2} emissive="#00b6d8" emissiveIntensity={0.55} />
      </mesh>
      <mesh scale={1.42}>
        <icosahedronGeometry args={[0.48, 1]} />
        <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.19} />
      </mesh>
      {serviceNodes.map((position, index) => (
        <group key={index} position={position}>
          <mesh>
            <octahedronGeometry args={[0.15, 0]} />
            <meshStandardMaterial color={serviceColors[index]} emissive={serviceColors[index]} emissiveIntensity={1.1} metalness={0.6} roughness={0.24} />
          </mesh>
          <mesh scale={1.65}>
            <sphereGeometry args={[0.15, 12, 12]} />
            <meshBasicMaterial color={serviceColors[index]} wireframe transparent opacity={0.16} />
          </mesh>
        </group>
      ))}
      {serviceNodes.map((_, index) => (
        <mesh key={`packet-${index}`} ref={(element) => { packets.current[index] = element; }}>
          <sphereGeometry args={[0.042, 10, 10]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.7} />
        </mesh>
      ))}
      <pointLight ref={light} position={[0, 0, 2]} color="#00d4ff" intensity={3.5} distance={7} />
      <pointLight position={[-3, 1.5, 2]} color="#ff7a3d" intensity={2} distance={7} />
    </group>
  );
}

function Scene({ pointer }) {
  return (
    <>
      <color attach="background" args={["#050608"]} />
      <fog attach="fog" args={["#050608", 8, 18]} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 4, 5]} color="#dbeeff" intensity={1} />
      <StarField pointer={pointer} />
      <ServiceTopology pointer={pointer} />
    </>
  );
}

export default function SpaceScene() {
  const pointer = useRef({ x: 0, y: 0 });
  const sceneRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  useEffect(() => {
    const updatePointer = (event) => {
      pointer.current = { x: (event.clientX / window.innerWidth) * 2 - 1, y: 1 - (event.clientY / window.innerHeight) * 2 };
    };
    window.addEventListener("pointermove", updatePointer, { passive: true });
    return () => window.removeEventListener("pointermove", updatePointer);
  }, []);
  useEffect(() => {
    if (!sceneRef.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(sceneRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sceneRef} className="space-scene-canvas">
      <Canvas camera={{ position: [0, 0, 8.2], fov: 40 }} dpr={[1, 1.4]} gl={{ antialias: true, alpha: false, powerPreference: "low-power" }} frameloop={prefersReducedMotion || !visible ? "demand" : "always"} aria-hidden="true">
        <Scene pointer={pointer} />
      </Canvas>
    </div>
  );
}
