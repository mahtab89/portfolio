import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float } from "@react-three/drei"

function FloatingGeo() {
  const a = useRef()
  const b = useRef()
  const c = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    a.current.rotation.x = t * 0.4
    a.current.rotation.y = t * 0.3
    b.current.rotation.x = t * -0.3
    b.current.rotation.z = t * 0.4
    c.current.rotation.y = t * 0.5
    c.current.rotation.z = t * -0.25
  })

  return (
    <>
      <Float speed={2} floatIntensity={1.5} rotationIntensity={0.3}>
        <mesh ref={a} position={[0, 0, 0]}>
          <octahedronGeometry args={[1.1, 0]} />
          <meshStandardMaterial color="#6366f1" emissive="#4338ca" emissiveIntensity={0.4} wireframe />
        </mesh>
      </Float>

      <Float speed={1.5} floatIntensity={1} rotationIntensity={0.2}>
        <mesh ref={b} position={[2.2, 0.5, -1]}>
          <tetrahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.6} />
        </mesh>
      </Float>

      <Float speed={2.5} floatIntensity={1.2} rotationIntensity={0.4}>
        <mesh ref={c} position={[-2, -0.4, -0.5]}>
          <dodecahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="#ec4899" emissive="#be185d" emissiveIntensity={0.5} />
        </mesh>
      </Float>
    </>
  )
}

export default function ProjectScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6] }} gl={{ antialias: true }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]}  color="#6366f1" intensity={2.5} />
      <pointLight position={[-3,-3,-3]} color="#22d3ee" intensity={1.5} />
      <FloatingGeo />
    </Canvas>
  )
}
