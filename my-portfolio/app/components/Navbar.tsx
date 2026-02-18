'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [active, setActive] = useState('Home')

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const scrollTo = (id: string) => {
        const el = document.getElementById(id.toLowerCase())
        el?.scrollIntoView({ behavior: 'smooth' })
        setActive(id)
        setMobileOpen(false)
    }

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 left-0 right-0 z-50"
                style={{
                    background: scrolled ? 'rgba(2, 2, 5, 0.9)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(20px)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(92,103,255,0.12)' : 'none',
                    transition: 'all 0.4s ease',
                }}
            >
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="orbitron text-xl font-black tracking-widest cursor-none"
                        style={{
                            background: 'linear-gradient(135deg, #5c67ff, #00f5c4)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        AK<span style={{ color: '#ff4d6d', WebkitTextFillColor: '#ff4d6d' }}>.</span>
                    </motion.div>

                    {/* Desktop links */}
                    <div className="hidden md:flex items-center gap-8">
                        {links.map((link) => (
                            <motion.button
                                key={link}
                                onClick={() => scrollTo(link)}
                                className="relative mono text-xs tracking-widest uppercase transition-colors cursor-none"
                                style={{ color: active === link ? '#5c67ff' : '#6b6b8a' }}
                                whileHover={{ color: '#e8e8ff' }}
                            >
                                {active === link && (
                                    <motion.span
                                        layoutId="nav-indicator"
                                        className="absolute -bottom-1 left-0 right-0 h-px"
                                        style={{ background: 'linear-gradient(90deg, #5c67ff, #00f5c4)' }}
                                    />
                                )}
                                {link}
                            </motion.button>
                        ))}

                        <motion.a
                            href="https://github.com/AKASHPATEL123500"
                            target="_blank"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-primary"
                        >
                            <span>GitHub</span>
                        </motion.a>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden cursor-none text-[var(--text)]"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 30 }}
                        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
                        style={{ background: 'rgba(2, 2, 5, 0.98)', backdropFilter: 'blur(20px)' }}
                    >
                        {links.map((link, i) => (
                            <motion.button
                                key={link}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.08 }}
                                onClick={() => scrollTo(link)}
                                className="orbitron text-3xl font-black tracking-widest cursor-none"
                                style={{ color: active === link ? '#5c67ff' : '#6b6b8a' }}
                            >
                                {link}
                            </motion.button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}