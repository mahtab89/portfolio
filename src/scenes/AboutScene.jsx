import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"

function TorusKnot() {
  const ref = useRef()
  useFrame((state) => {
    ref.current.rotation.x = state.clock.elapsedTime * 0.18
    ref.current.rotation.y = state.clock.elapsedTime * 0.26
  })
  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[1.2, 0.38, 128, 16]} />
      <meshStandardMaterial
        color="#6366f1"
        emissive="#4338ca"
        emissiveIntensity={0.35}
        roughness={0.1}
        metalness={0.85}
      />
    </mesh>
  )
}

export default function AboutScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }} gl={{ antialias: true }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 4, 4]} intensity={1.5} />
      <pointLight position={[-3,  2, 1]} color="#8b5cf6" intensity={3} />
      <pointLight position={[ 3, -2, 1]} color="#22d3ee" intensity={2} />
      <TorusKnot />
    </Canvas>
  )
}
