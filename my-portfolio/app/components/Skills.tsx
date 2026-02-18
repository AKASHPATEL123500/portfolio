'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionWrapper, { SectionTitle } from './SectionWrapper'

const skills = {
    Frontend: [
        { name: 'React.js', level: 85 },
        { name: 'Next.js', level: 80 },
        { name: 'HTML/CSS/JS', level: 90 },
        { name: 'Tailwind CSS', level: 85 },
        { name: 'Framer Motion', level: 70 },
    ],
    Backend: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 85 },
        { name: 'Python', level: 75 },
        { name: 'JWT / WebAuthn', level: 80 },
        { name: 'REST APIs', level: 90 },
    ],
    Database: [
        { name: 'MongoDB/Mongoose', level: 80 },
        { name: 'PostgreSQL', level: 75 },
        { name: 'Database Design', level: 75 },
    ],
    'Tools & Other': [
        { name: 'OpenCV (Python)', level: 70 },
        { name: 'Git & GitHub', level: 85 },
        { name: 'DSA (Starting)', level: 30 },
        { name: 'Linux / Terminal', level: 75 },
    ],
}

const techIcons = [
    'React', 'Next.js', 'Node.js', 'Express', 'TypeScript',
    'Python', 'MongoDB', 'PostgreSQL', 'Tailwind', 'Git',
    'JWT', 'OpenCV', 'Framer', 'Docker', 'REST'
]

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    const color = level >= 80 ? '#00f5c4' : level >= 70 ? '#5c67ff' : level >= 50 ? '#f59e0b' : '#ff4d6d'

    return (
        <div ref={ref} className="mb-4">
            <div className="flex justify-between items-center mb-2">
                <span className="mono text-xs" style={{ color: '#e8e8ff' }}>{name}</span>
                <span className="mono text-xs" style={{ color }}>{level}%</span>
            </div>
            <div
                className="h-1 w-full relative overflow-hidden"
                style={{ background: 'rgba(92,103,255,0.1)', borderRadius: 2 }}
            >
                <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${level}%` } : {}}
                    transition={{ duration: 1.2, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full relative"
                    style={{
                        background: `linear-gradient(90deg, ${color}80, ${color})`,
                        borderRadius: 2,
                        boxShadow: `0 0 10px ${color}60`,
                    }}
                >
                    <div
                        className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
                        style={{ background: color, boxShadow: `0 0 8px ${color}` }}
                    />
                </motion.div>
            </div>
        </div>
    )
}

export default function Skills() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    return (
        <SectionWrapper id="skills">
            <SectionTitle tag="Technical Skills" title="My" accent="Arsenal" />

            {/* Tech cloud */}
            <div ref={ref} className="flex flex-wrap gap-3 mb-16">
                {techIcons.map((tech, i) => (
                    <motion.div
                        key={tech}
                        initial={{ opacity: 0, scale: 0, rotate: -10 }}
                        animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                        transition={{ delay: i * 0.05, type: 'spring', damping: 15 }}
                        whileHover={{ scale: 1.1, rotate: 3 }}
                        className="mono text-xs px-4 py-2 neon-border cursor-none"
                        style={{
                            background: 'rgba(13,13,26,0.6)',
                            color: '#5c67ff',
                            backdropFilter: 'blur(10px)',
                        }}
                    >
                        {tech}
                    </motion.div>
                ))}
            </div>

            {/* Skill bars grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-8">
                {Object.entries(skills).map(([category, items]) => (
                    <div key={category}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-4 h-px" style={{ background: '#5c67ff' }} />
                            <span className="orbitron text-xs font-bold tracking-widest uppercase" style={{ color: '#5c67ff' }}>
                                {category}
                            </span>
                        </div>
                        {items.map((skill, i) => (
                            <SkillBar key={skill.name} name={skill.name} level={skill.level} index={i} />
                        ))}
                    </div>
                ))}
            </div>
        </SectionWrapper>
    )
}