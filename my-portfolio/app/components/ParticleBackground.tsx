'use client'
import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count = 2000 }) {
    const mesh = useRef<THREE.Points>(null!)
    const time = useRef(0)

    const [positions, colors] = useMemo(() => {
        const positions = new Float32Array(count * 3)
        const colors = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 20
            positions[i * 3 + 1] = (Math.random() - 0.5) * 20
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10
            // Mix between accent colors
            const t = Math.random()
            if (t < 0.5) {
                colors[i * 3] = 0.36; colors[i * 3 + 1] = 0.4; colors[i * 3 + 2] = 1.0
            } else if (t < 0.8) {
                colors[i * 3] = 0; colors[i * 3 + 1] = 0.96; colors[i * 3 + 2] = 0.77
            } else {
                colors[i * 3] = 1.0; colors[i * 3 + 1] = 0.3; colors[i * 3 + 2] = 0.43
            }
        }
        return [positions, colors]
    }, [count])

    useFrame((_, delta) => {
        time.current += delta * 0.1
        if (mesh.current) {
            mesh.current.rotation.y = time.current * 0.05
            mesh.current.rotation.x = Math.sin(time.current * 0.03) * 0.1
        }
    })

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                <bufferAttribute attach="attributes-color" args={[colors, 3]} />
            </bufferGeometry>
            <pointsMaterial
                size={0.03}
                vertexColors
                transparent
                opacity={0.7}
                sizeAttenuation
            />
        </points>
    )
}

export default function ParticleBackground() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 75 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <Particles />
            </Canvas>
        </div>
    )
}