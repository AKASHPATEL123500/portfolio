'use client'
import { useRef, ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'

interface Props {
    children: ReactNode
    id?: string
    className?: string
    delay?: number
}

export default function SectionWrapper({ children, id, className = '', delay = 0 }: Props) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id={id} ref={ref} className={`relative z-10 py-32 px-6 ${className}`}>
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-7xl mx-auto"
            >
                {children}
            </motion.div>
        </section>
    )
}

export function SectionTitle({ tag, title, accent }: { tag: string; title: string; accent?: string }) {
    return (
        <div className="mb-16">
            <div className="tag mb-4">{tag}</div>
            <h2
                className="orbitron font-black leading-none"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
                {title}
                {accent && <span className="gradient-text"> {accent}</span>}
            </h2>
        </div>
    )
}