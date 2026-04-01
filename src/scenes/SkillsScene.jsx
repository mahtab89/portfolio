import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"

function Electron({ radius, speed, phase, planeRot, color, size = 0.1 }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + phase
    // orbit in local XY plane; the parent group applies the tilt
    ref.current.position.x = Math.cos(t) * radius
    ref.current.position.y = Math.sin(t) * radius
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 10, 10]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} roughness={0.1} />
    </mesh>
  )
}

function Shell({ rotation, radius, color, speed, count }) {
  return (
    <group rotation={rotation}>
      {/* Ring path */}
      <mesh>
        <torusGeometry args={[radius, 0.005, 8, 80]} />
        <meshBasicMaterial color={color} transparent opacity={0.22} />
      </mesh>
      {/* Electrons */}
      {Array.from({ length: count }).map((_, i) => (
        <Electron
          key={i}
          radius={radius}
          speed={speed}
          phase={(Math.PI * 2 * i) / count}
          color={color}
          size={0.1}
        />
      ))}
    </group>
  )
}

function AtomModel() {
  const group = useRef()
  useFrame((state) => {
    group.current.rotation.y = state.clock.elapsedTime * 0.08
  })
  return (
    <group ref={group}>
      {/* Nucleus */}
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#4338ca"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
      {/* Orbital shells */}
      <Shell rotation={[Math.PI / 2, 0, 0]}        radius={2.2} color="#6366f1" speed={0.6}  count={2} />
      <Shell rotation={[Math.PI / 6, 0, Math.PI / 4]} radius={2.2} color="#22d3ee" speed={0.45} count={2} />
      <Shell rotation={[-Math.PI / 4, Math.PI / 5, 0]} radius={2.2} color="#ec4899" speed={0.3}  count={2} />
    </group>
  )
}

export default function SkillsScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6.5] }} gl={{ antialias: true }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[ 4, 4, 4]} color="#6366f1" intensity={3} />
      <pointLight position={[-4,-4,-4]} color="#22d3ee" intensity={2} />
      <AtomModel />
    </Canvas>
  )
}
