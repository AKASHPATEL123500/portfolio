'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionWrapper, { SectionTitle } from './SectionWrapper'
import { Code2, Server, Brain, Zap } from 'lucide-react'

const cards = [
    {
        icon: Code2,
        title: 'Frontend Dev',
        desc: 'Building pixel-perfect UIs with React, Next.js and modern CSS. Animations, 3D, the works.',
        color: '#5c67ff',
    },
    {
        icon: Server,
        title: 'Backend Engineer',
        desc: 'Node.js, Express, PostgreSQL, MongoDB. REST APIs, JWT auth, WebAuthn — secure and scalable.',
        color: '#00f5c4',
    },
    {
        icon: Brain,
        title: 'Python & CV',
        desc: 'OpenCV for computer vision, automation scripts, and exploring the Python ecosystem.',
        color: '#ff4d6d',
    },
    {
        icon: Zap,
        title: 'Always Learning',
        desc: 'Currently diving into DSA. Solving problems, improving logic, leveling up every day.',
        color: '#f59e0b',
    },
]

export default function About() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <SectionWrapper id="about">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
                {/* Left */}
                <div>
                    <SectionTitle tag="About Me" title="Who" accent="I Am" />

                    <div className="space-y-5 mono text-sm leading-relaxed" style={{ color: '#6b6b8a' }}>
                        <p>
                            <span style={{ color: '#5c67ff' }}>{'>'} </span>
                            Hey! I'm Akash Patel, a BCA 1st year student from Allahabad, UP.
                            Started coding 2 years ago and never looked back.
                        </p>
                        <p>
                            <span style={{ color: '#00f5c4' }}>{'>'} </span>
                            I'm a full-stack developer who loves building both beautiful UIs and robust
                            backends. From designing APIs with Node.js & Express to crafting interactive
                            frontends with React & Next.js — I handle it all.
                        </p>
                        <p>
                            <span style={{ color: '#ff4d6d' }}>{'>'} </span>
                            I've worked with PostgreSQL and MongoDB for databases, implemented JWT auth
                            and WebAuthn for security, and even explored computer vision with Python & OpenCV.
                        </p>
                        <p>
                            <span style={{ color: '#f59e0b' }}>{'>'} </span>
                            Currently starting my DSA journey and always looking to collaborate on
                            interesting projects. Let's build something awesome!
                        </p>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-3">
                        {['Allahabad, UP', 'BCA 1st Year', '2+ Years Coding', 'Open to Work'].map(item => (
                            <span
                                key={item}
                                className="mono text-xs px-3 py-2"
                                style={{
                                    border: '1px solid rgba(92,103,255,0.3)',
                                    color: '#5c67ff',
                                    background: 'rgba(92,103,255,0.05)',
                                }}
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Right — Cards */}
                <div ref={ref} className="grid grid-cols-2 gap-4">
                    {cards.map((card, i) => {
                        const Icon = card.icon
                        return (
                            <motion.div
                                key={card.title}
                                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                                transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                whileHover={{ y: -8, scale: 1.02 }}
                                className="neon-border p-6 relative overflow-hidden cursor-none"
                                style={{ background: 'rgba(13, 13, 26, 0.6)', backdropFilter: 'blur(10px)' }}
                            >
                                <div
                                    className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
                                    style={{
                                        background: `radial-gradient(circle at top left, ${card.color}10, transparent 60%)`,
                                    }}
                                />
                                <Icon
                                    size={28}
                                    className="mb-4"
                                    style={{ color: card.color }}
                                />
                                <h3 className="orbitron font-bold text-sm mb-2" style={{ color: '#e8e8ff' }}>
                                    {card.title}
                                </h3>
                                <p className="mono text-xs leading-relaxed" style={{ color: '#6b6b8a' }}>
                                    {card.desc}
                                </p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </SectionWrapper>
    )
}