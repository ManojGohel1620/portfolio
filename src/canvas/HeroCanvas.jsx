import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Animated tech orb with distortion shader
 */
const TechOrb = ({ position, color, scale = 1, speed = 1 }) => {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * speed
  })

  return (
    <Float speed={speed * 2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <Sphere args={[1, 64, 64]}>
          <MeshDistortMaterial
            color={color}
            attach="material"
            distort={0.35}
            speed={2}
            roughness={0.1}
            metalness={0.8}
            transparent
            opacity={0.85}
          />
        </Sphere>
      </mesh>
    </Float>
  )
}

/**
 * Floating ring geometry
 */
const Ring = ({ position, color, rotation = [0, 0, 0], scale = 1 }) => {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.4
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.2
  })

  return (
    <Float speed={1.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
        <torusGeometry args={[1, 0.08, 16, 100]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          transparent
          opacity={0.6}
          wireframe={false}
        />
      </mesh>
    </Float>
  )
}

/**
 * Particle field
 */
const ParticleField = ({ count = 120 }) => {
  const meshRef = useRef()

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return pos
  }, [count])

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.03
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.01
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#6366f1"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

/**
 * Central glowing core
 */
const CoreSphere = () => {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.15
    // Pulsing scale
    const scale = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.04
    meshRef.current.scale.setScalar(scale)
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <Sphere args={[1.2, 64, 64]}>
        <MeshDistortMaterial
          color="#4f46e5"
          distort={0.25}
          speed={1.5}
          roughness={0}
          metalness={1}
          emissive="#312e81"
          emissiveIntensity={0.3}
        />
      </Sphere>
    </mesh>
  )
}

/**
 * Main 3D Hero Canvas Scene
 */
const HeroCanvas = () => {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#6366f1" />
          <pointLight position={[-10, -10, -10]} intensity={0.8} color="#8b5cf6" />
          <pointLight position={[5, -5, 5]} intensity={0.6} color="#06b6d4" />

          {/* Central Core */}
          <CoreSphere />

          {/* Satellite Orbs */}
          <TechOrb position={[3.5, 1.5, -2]} color="#61DAFB" scale={0.55} speed={0.8} />
          <TechOrb position={[-3.5, -1, -1]} color="#339933" scale={0.45} speed={1.1} />
          <TechOrb position={[2.5, -2.5, -1]} color="#47A248" scale={0.4} speed={0.9} />
          <TechOrb position={[-2.5, 2, -2]} color="#8b5cf6" scale={0.5} speed={1.2} />
          <TechOrb position={[0.5, 3.5, -2]} color="#06b6d4" scale={0.38} speed={0.7} />
          <TechOrb position={[-1.5, -3, -1.5]} color="#F7DF1E" scale={0.35} speed={1.0} />

          {/* Floating Rings */}
          <Ring position={[0, 0, 0]} color="#6366f1" scale={2.2} rotation={[Math.PI / 4, 0, 0]} />
          <Ring position={[0, 0, 0]} color="#8b5cf6" scale={3} rotation={[0, Math.PI / 4, Math.PI / 6]} />

          {/* Particles */}
          <ParticleField count={150} />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default HeroCanvas