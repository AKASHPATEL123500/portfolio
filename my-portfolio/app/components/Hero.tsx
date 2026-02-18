'use client'
import { useRef, useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float, Ring } from '@react-three/drei'
import * as THREE from 'three'
import { Github, Mail, ExternalLink, ChevronDown } from 'lucide-react'

function AnimatedSphere() {
    const meshRef = useRef<THREE.Mesh>(null!)
    const mouseX = useRef(0)
    const mouseY = useRef(0)

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            mouseX.current = (e.clientX / window.innerWidth - 0.5) * 2
            mouseY.current = -(e.clientY / window.innerHeight - 0.5) * 2
        }
        window.addEventListener('mousemove', onMove)
        return () => window.removeEventListener('mousemove', onMove)
    }, [])

    useFrame(({ clock }) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += (mouseY.current * 0.5 - meshRef.current.rotation.x) * 0.05
            meshRef.current.rotation.y += (mouseX.current * 0.5 - meshRef.current.rotation.y) * 0.05
            meshRef.current.rotation.z = clock.getElapsedTime() * 0.1
        }
    })

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere ref={meshRef} args={[1.8, 128, 128]}>
                <MeshDistortMaterial
                    color="#5c67ff"
                    attach="material"
                    distort={0.4}
                    speed={2}
                    roughness={0}
                    metalness={0.8}
                    envMapIntensity={1}
                    wireframe={false}
                />
            </Sphere>
            {/* Rings around sphere */}
            <Ring args={[2.2, 2.4, 64]} rotation={[Math.PI / 2, 0, 0]}>
                <meshBasicMaterial color="#00f5c4" transparent opacity={0.3} />
            </Ring>
            <Ring args={[2.6, 2.7, 64]} rotation={[Math.PI / 3, 0, 0]}>
                <meshBasicMaterial color="#5c67ff" transparent opacity={0.2} />
            </Ring>
        </Float>
    )
}

const roles = [
    'Full Stack Developer',
    'Backend Engineer',
    'React & Next.js Dev',
    'Node.js Expert',
    'Python Developer',
    'DSA Enthusiast',
]

function TypewriterRoles() {
    const [index, setIndex] = useState(0)
    const [displayed, setDisplayed] = useState('')
    const [deleting, setDeleting] = useState(false)

    useEffect(() => {
        const target = roles[index]
        let timeout: NodeJS.Timeout

        if (!deleting && displayed.length < target.length) {
            timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 80)
        } else if (!deleting && displayed.length === target.length) {
            timeout = setTimeout(() => setDeleting(true), 2000)
        } else if (deleting && displayed.length > 0) {
            timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
        } else if (deleting && displayed.length === 0) {
            setDeleting(false)
            setIndex((i) => (i + 1) % roles.length)
        }

        return () => clearTimeout(timeout)
    }, [displayed, deleting, index])

    return (
        <span className="gradient-text">
            {displayed}
            <span className="animate-pulse" style={{ color: '#5c67ff' }}>|</span>
        </span>
    )
}

export default function Hero() {
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const springX = useSpring(mouseX, { damping: 30, stiffness: 200 })
    const springY = useSpring(mouseY, { damping: 30, stiffness: 200 })

    const handleMouseMove = (e: React.MouseEvent) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mouseX.set((e.clientX - rect.left - rect.width / 2) / 30)
        mouseY.set((e.clientY - rect.top - rect.height / 2) / 30)
    }

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden"
            onMouseMove={handleMouseMove}
        >
            {/* Scanline overlay */}
            <div
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
                }}
            />

            <div className="max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
                {/* Left — Text */}
                <motion.div
                    style={{ x: springX, y: springY }}
                    className="relative z-10"
                >
                    {/* Status badge */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="flex items-center gap-3 mb-8"
                    >
                        <span className="tag">Available for Work</span>
                        <span
                            className="w-2 h-2 rounded-full animate-pulse"
                            style={{ background: '#00f5c4', boxShadow: '0 0 8px #00f5c4' }}
                        />
                    </motion.div>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="orbitron font-black mb-4 leading-none tracking-tight"
                        style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
                    >
                        <span style={{ color: '#e8e8ff' }}>AKASH</span>
                        <br />
                        <span
                            data-text="PATEL"
                            className="glitch-text"
                            style={{
                                background: 'linear-gradient(135deg, #5c67ff, #00f5c4)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            PATEL
                        </span>
                    </motion.h1>

                    {/* Role typewriter */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="orbitron text-lg md:text-2xl font-bold mb-6 h-10"
                    >
                        <TypewriterRoles />
                    </motion.div>

                    {/* Short bio */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="mono text-sm leading-relaxed mb-10 max-w-lg"
                        style={{ color: '#6b6b8a' }}
                    >
                        {'>'} BCA 1st Year Student @ Allahabad{' '}
                        <span style={{ color: '#00f5c4' }}>// 2+ years of coding</span>
                        <br />
                        {'>'} Building scalable backends & interactive frontends
                        <br />
                        {'>'} From REST APIs to 3D UIs — I ship full-stack solutions
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="flex flex-wrap gap-4 mb-12"
                    >
                        <button className="btn-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                            <span>View Projects</span>
                        </button>
                        <button className="btn-outline" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                            Contact Me
                        </button>
                    </motion.div>

                    {/* Social links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="flex items-center gap-6"
                    >
                        {[
                            { icon: Github, href: 'https://github.com/AKASHPATEL123500', label: 'GitHub' },
                            { icon: Mail, href: 'mailto:allahabadkin@gmail.com', label: 'Email' },
                        ].map(({ icon: Icon, href, label }) => (
                            <motion.a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-2 mono text-xs tracking-widest uppercase transition-colors cursor-none"
                                style={{ color: '#6b6b8a' }}
                            >
                                <Icon size={18} />
                                {label}
                            </motion.a>
                        ))}

                        <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
                        <span className="mono text-xs" style={{ color: '#3d3d5c' }}>
                            {/* Add LinkedIn, Twitter links here later */}
              // more socials coming
                        </span>
                    </motion.div>
                </motion.div>

                {/* Right — 3D Sphere */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-[500px] lg:h-[700px]"
                >
                    {/* Glow behind sphere */}
                    <div
                        className="absolute inset-0 rounded-full pointer-events-none"
                        style={{
                            background: 'radial-gradient(circle at center, rgba(92,103,255,0.2) 0%, transparent 70%)',
                            filter: 'blur(40px)',
                        }}
                    />
                    <Canvas camera={{ position: [0, 0, 4], fov: 60 }}>
                        <ambientLight intensity={0.3} />
                        <pointLight position={[5, 5, 5]} intensity={2} color="#5c67ff" />
                        <pointLight position={[-5, -5, 5]} intensity={1} color="#00f5c4" />
                        <pointLight position={[0, 5, -5]} intensity={0.5} color="#ff4d6d" />
                        <AnimatedSphere />
                    </Canvas>

                    {/* Floating stats */}
                    {[
                        { label: '2+', sub: 'Years Exp', top: '15%', left: '-10%' },
                        { label: '6+', sub: 'Projects', top: '70%', right: '-5%' },
                        { label: '8+', sub: 'Skills', top: '15%', right: '-5%' },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.8 + i * 0.15, type: 'spring' }}
                            className="absolute neon-border px-4 py-3 text-center"
                            style={{
                                background: 'rgba(13, 13, 26, 0.8)',
                                backdropFilter: 'blur(10px)',
                                top: stat.top,
                                left: 'left' in stat ? stat.left : undefined,
                                right: 'right' in stat ? stat.right : undefined,
                            }}
                        >
                            <div className="orbitron text-2xl font-black gradient-text">{stat.label}</div>
                            <div className="mono text-xs" style={{ color: '#6b6b8a' }}>{stat.sub}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-none"
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
                <span className="mono text-xs tracking-widest uppercase" style={{ color: '#3d3d5c' }}>
                    Scroll
                </span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    <ChevronDown size={16} style={{ color: '#5c67ff' }} />
                </motion.div>
            </motion.div>
        </section>
    )
}