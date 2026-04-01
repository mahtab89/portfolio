import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Stars } from "@react-three/drei"

function MainShape() {
  const ref = useRef()
  useFrame((state) => {
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.15
    ref.current.rotation.y += 0.0035
  })
  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[2.2, 0]} />
        <meshStandardMaterial
          color="#818cf8"
          emissive="#4f46e5"
          emissiveIntensity={0.55}
          wireframe
        />
      </mesh>
    </Float>
  )
}

function OrbitalRing({ radius, tiltX, tiltZ, color, speed, offset }) {
  const group = useRef()
  const ball  = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + offset
    ball.current.position.x = Math.cos(t) * radius
    ball.current.position.y = Math.sin(t) * radius
    group.current.rotation.x = tiltX
    group.current.rotation.z = tiltZ
  })
  return (
    <group ref={group}>
      <mesh>
        <torusGeometry args={[radius, 0.004, 8, 80]} />
        <meshBasicMaterial color={color} transparent opacity={0.18} />
      </mesh>
      <mesh ref={ball}>
        <sphereGeometry args={[0.09, 8, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} />
      </mesh>
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 9], fov: 58 }} gl={{ antialias: true }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 4, 4]} intensity={0.9} />
      <pointLight position={[-4, -2, -2]} color="#6366f1" intensity={3} />
      <pointLight position={[3,  3,  2]} color="#22d3ee" intensity={1.5} />

      <Stars radius={90} depth={60} count={3500} factor={3} saturation={0} fade speed={0.8} />

      <MainShape />
      <OrbitalRing radius={3.4} tiltX={0.35}  tiltZ={0.1}  color="#6366f1" speed={0.45} offset={0} />
      <OrbitalRing radius={4.4} tiltX={-0.55} tiltZ={0.25} color="#22d3ee" speed={0.28} offset={1} />
      <OrbitalRing radius={5.5} tiltX={0.9}   tiltZ={-0.3} color="#ec4899" speed={0.18} offset={2} />
    </Canvas>
  )
}
