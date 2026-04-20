'use client'

import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── Refractive glass sphere with breathing vertices ── */
function Sphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const matRef = useRef<any>(null)
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1.6, 64), [])
  const origPos = useRef<Float32Array | null>(null)
  const scrollProgress = useRef(0)

  // Cache original vertex positions once geo is ready
  useEffect(() => {
    const pos = geo.attributes.position as THREE.BufferAttribute
    origPos.current = new Float32Array(pos.array)
  }, [geo])

  // Scroll sync — only kill THIS trigger on cleanup
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 2,
      onUpdate: (self) => { scrollProgress.current = self.progress },
    })
    return () => trigger.kill()
  }, [])

  useFrame(({ clock }) => {
    const mesh = meshRef.current
    if (!mesh || !origPos.current) return

    const t = clock.getElapsedTime()
    const sp = scrollProgress.current

    // Cinematic scroll-driven rotation (no bounce, pure inertia)
    mesh.rotation.y = sp * Math.PI * 1.2 + t * 0.06
    mesh.rotation.x = sp * Math.PI * 0.4 + Math.sin(t * 0.12) * 0.08
    // Z parallax — feels like moving past a physical object
    mesh.position.z = sp * 1.4

    // Organic vertex breathing via sin-noise
    const pos = mesh.geometry.attributes.position as THREE.BufferAttribute
    const orig = origPos.current
    for (let i = 0; i < pos.count; i++) {
      const ox = orig[i * 3], oy = orig[i * 3 + 1], oz = orig[i * 3 + 2]
      const len = Math.sqrt(ox * ox + oy * oy + oz * oz)
      const nx = ox / len, ny = oy / len, nz = oz / len
      const d = 1 +
        Math.sin(ox * 2.1 + t * 0.3)  * 0.04 +
        Math.sin(oy * 1.8 + t * 0.25) * 0.04 +
        Math.sin(oz * 2.4 + t * 0.35) * 0.03
      pos.setXYZ(i, nx * len * d, ny * len * d, nz * len * d)
    }
    pos.needsUpdate = true
    mesh.geometry.computeVertexNormals()
  })

  return (
    <mesh ref={meshRef} geometry={geo} castShadow>
      <MeshTransmissionMaterial
        ref={matRef}
        transmission={0.96}
        thickness={2.8}
        roughness={0.04}
        chromaticAberration={0.12}
        anisotropicBlur={0.08}
        distortion={0.18}
        distortionScale={0.4}
        temporalDistortion={0.05}
        color="#b8f0e8"
        attenuationColor="#4df0d8"
        attenuationDistance={3}
        ior={1.48}
        metalness={0.0}
        envMapIntensity={1.8}
        backside
        backsideThickness={0.5}
        samples={10}
      />
    </mesh>
  )
}

/* ── Floating teal particles ── */
function Particles({ count = 100 }: { count?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const data = useMemo(() =>
    Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 14,
      y: (Math.random() - 0.5) * 14,
      z: (Math.random() - 0.5) * 8,
      speed: Math.random() * 0.3 + 0.05,
      offset: Math.random() * Math.PI * 2,
      size: Math.random() * 0.018 + 0.006,
    })),
  [count])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    data.forEach((p, i) => {
      dummy.position.set(
        p.x + Math.sin(t * p.speed + p.offset) * 0.3,
        p.y + Math.cos(t * p.speed * 0.7 + p.offset) * 0.4,
        p.z,
      )
      dummy.scale.setScalar(p.size)
      dummy.updateMatrix()
      meshRef.current?.setMatrixAt(i, dummy.matrix)
    })
    if (meshRef.current) meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#4df0d8" transparent opacity={0.55} />
    </instancedMesh>
  )
}

/* ── Slow-spinning ambient ring ── */
function Ring() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.x = clock.getElapsedTime() * 0.08
    ref.current.rotation.z = clock.getElapsedTime() * 0.05
  })
  return (
    <mesh ref={ref}>
      <torusGeometry args={[2.5, 0.012, 12, 120]} />
      <meshBasicMaterial color="#736efe" transparent opacity={0.22} />
    </mesh>
  )
}

/* ── Scene root ── */
function Scene() {
  const { size } = useThree()
  const isMobile = size.width < 768
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={0.8} color="#4df0d8" />
      <pointLight position={[3, 4, -3]} intensity={0.6} color="#736efe" />
      <pointLight position={[0, 0, 2]} intensity={0.4} color="#C4823A" />
      <Environment preset="city" />
      <Sphere />
      {!isMobile && <Particles />}
      <Ring />
    </>
  )
}

/* ── Canvas (imported via next/dynamic ssr:false in Hero) ── */
export default function GlassMonolith() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <Scene />
    </Canvas>
  )
}
