'use client'
import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
    const cursorX = useMotionValue(-100)
    const cursorY = useMotionValue(-100)
    const springX = useSpring(cursorX, { damping: 25, stiffness: 700 })
    const springY = useSpring(cursorY, { damping: 25, stiffness: 700 })

    const trailX = useSpring(cursorX, { damping: 40, stiffness: 200 })
    const trailY = useSpring(cursorY, { damping: 40, stiffness: 200 })

    const isHovering = useRef(false)

    useEffect(() => {
        const move = (e: MouseEvent) => {
            cursorX.set(e.clientX)
            cursorY.set(e.clientY)
        }

        const handleHover = () => { isHovering.current = true }
        const handleLeave = () => { isHovering.current = false }

        document.addEventListener('mousemove', move)
        document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
            el.addEventListener('mouseenter', handleHover)
            el.addEventListener('mouseleave', handleLeave)
        })

        return () => document.removeEventListener('mousemove', move)
    }, [])

    return (
        <>
            {/* Main dot */}
            <motion.div
                style={{ x: springX, y: springY }}
                className="fixed top-0 left-0 z-9999 pointer-events-none"
            >
                <div
                    style={{
                        width: 8,
                        height: 8,
                        background: '#5c67ff',
                        borderRadius: '50%',
                        transform: 'translate(-50%, -50%)',
                        boxShadow: '0 0 10px #5c67ff, 0 0 20px rgba(92,103,255,0.5)',
                    }}
                />
            </motion.div>

            {/* Trail ring */}
            <motion.div
                style={{ x: trailX, y: trailY }}
                className="fixed top-0 left-0 z-9998 pointer-events-none"
            >
                <div
                    style={{
                        width: 36,
                        height: 36,
                        border: '1px solid rgba(92, 103, 255, 0.6)',
                        borderRadius: '50%',
                        transform: 'translate(-50%, -50%)',
                        mixBlendMode: 'difference',
                    }}
                />
            </motion.div>
        </>
    )
}