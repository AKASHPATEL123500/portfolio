'use client'
import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import SectionWrapper, { SectionTitle } from './SectionWrapper'
import { Github, ExternalLink, ChevronRight } from 'lucide-react'

const projects = [
    {
        id: 1,
        title: 'Project Alpha',
        subtitle: 'Full Stack Web App',
        desc: 'A powerful full-stack application built with Next.js, Node.js, Express, and PostgreSQL. Features JWT authentication, RESTful APIs, and a responsive modern UI.',
        tags: ['Next.js', 'Node.js', 'PostgreSQL', 'JWT', 'Express'],
        github: 'https://github.com/AKASHPATEL123500',
        live: '#',
        status: 'Completed',
        color: '#5c67ff',
        num: '01',
    },
    {
        id: 2,
        title: 'Project Beta',
        subtitle: 'Backend API Service',
        desc: 'Scalable REST API with Node.js & Express. MongoDB with Mongoose ODM, WebAuthn for passwordless auth, JWT tokens, and comprehensive error handling.',
        tags: ['Node.js', 'Express', 'MongoDB', 'WebAuthn', 'REST API'],
        github: 'https://github.com/AKASHPATEL123500',
        live: '#',
        status: 'Completed',
        color: '#00f5c4',
        num: '02',
    },
    {
        id: 3,
        title: 'Project Gamma',
        subtitle: 'Python CV Project',
        desc: 'Computer vision project using Python and OpenCV. Real-time image processing, object detection, and visual automation — exploring the intersection of code and sight.',
        tags: ['Python', 'OpenCV', 'Computer Vision', 'NumPy'],
        github: 'https://github.com/AKASHPATEL123500',
        live: '#',
        status: 'Completed',
        color: '#ff4d6d',
        num: '03',
    },
    {
        id: 4,
        title: 'Project Delta',
        subtitle: 'React Dashboard',
        desc: 'Interactive data dashboard built with React.js. Real-time data visualization, responsive design, and smooth animations for an engaging user experience.',
        tags: ['React.js', 'Tailwind CSS', 'Chart.js', 'REST API'],
        github: 'https://github.com/AKASHPATEL123500',
        live: '#',
        status: 'Coming Soon',
        color: '#f59e0b',
        num: '04',
    },
    {
        id: 5,
        title: 'Project Epsilon',
        subtitle: 'Auth System',
        desc: 'Full authentication system with JWT and WebAuthn. Secure password hashing, refresh tokens, role-based access control, and OAuth integration.',
        tags: ['Node.js', 'JWT', 'WebAuthn', 'PostgreSQL', 'Security'],
        github: 'https://github.com/AKASHPATEL123500',
        live: '#',
        status: 'Coming Soon',
        color: '#8b5cf6',
        num: '05',
    },
    {
        id: 6,
        title: 'Project Zeta',
        subtitle: 'E-Commerce Platform',
        desc: 'Full-stack e-commerce solution with Next.js frontend, Node.js backend, PostgreSQL database, payment integration, and admin dashboard.',
        tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Full Stack'],
        github: 'https://github.com/AKASHPATEL123500',
        live: '#',
        status: 'Coming Soon',
        color: '#ec4899',
        num: '06',
    },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
    const [hovered, setHovered] = useState(false)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-50px' })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: (index % 3) * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            className="relative overflow-hidden cursor-none group"
            style={{
                background: 'rgba(13, 13, 26, 0.7)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${hovered ? project.color + '50' : 'rgba(100,100,255,0.12)'}`,
                transition: 'border-color 0.3s',
                boxShadow: hovered ? `0 0 40px ${project.color}20` : '0 0 20px rgba(92,103,255,0.05)',
            }}
        >
            {/* Top glow on hover */}
            <motion.div
                animate={{ opacity: hovered ? 1 : 0 }}
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
            />

            {/* BG gradient on hover */}
            <motion.div
                animate={{ opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `radial-gradient(circle at top center, ${project.color}08, transparent 60%)`,
                }}
            />

            <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span
                                className="orbitron text-5xl font-black opacity-10"
                                style={{ color: project.color, lineHeight: 1 }}
                            >
                                {project.num}
                            </span>
                            <span
                                className="mono text-xs px-2 py-1"
                                style={{
                                    border: `1px solid ${project.color}40`,
                                    color: project.color,
                                    background: `${project.color}10`,
                                }}
                            >
                                {project.status}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <motion.a
                            href={project.github}
                            target="_blank"
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            className="cursor-none"
                            style={{ color: '#6b6b8a' }}
                        >
                            <Github size={18} />
                        </motion.a>
                        <motion.a
                            href={project.live}
                            target="_blank"
                            whileHover={{ scale: 1.2, rotate: -5 }}
                            className="cursor-none"
                            style={{ color: '#6b6b8a' }}
                        >
                            <ExternalLink size={18} />
                        </motion.a>
                    </div>
                </div>

                <h3 className="orbitron font-black text-xl mb-1" style={{ color: '#e8e8ff' }}>
                    {project.title}
                </h3>
                <p className="mono text-xs mb-4" style={{ color: project.color }}>
                    {project.subtitle}
                </p>
                <p className="mono text-xs leading-relaxed mb-6" style={{ color: '#6b6b8a' }}>
                    {project.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                        <span
                            key={tag}
                            className="mono text-xs px-2 py-1"
                            style={{
                                background: 'rgba(92,103,255,0.08)',
                                border: '1px solid rgba(92,103,255,0.15)',
                                color: '#6b6b8a',
                            }}
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Arrow on hover */}
                <motion.div
                    animate={{ x: hovered ? 0 : -10, opacity: hovered ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-1 mt-4 mono text-xs"
                    style={{ color: project.color }}
                >
                    View Project <ChevronRight size={14} />
                </motion.div>
            </div>
        </motion.div>
    )
}

export default function Projects() {
    return (
        <SectionWrapper id="projects">
            <SectionTitle tag="My Work" title="Featured" accent="Projects" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, i) => (
                    <ProjectCard key={project.id} project={project} index={i} />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-center mt-12"
            >
                <a
                    href="https://github.com/AKASHPATEL123500"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline cursor-none inline-block"
                >
                    View All on GitHub
                </a>
            </motion.div>
        </SectionWrapper>
    )
}