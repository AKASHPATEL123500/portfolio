'use client'
import { motion } from 'framer-motion'
import { Github, Mail, Heart } from 'lucide-react'

export default function Footer() {
    return (
        <footer
            className="relative z-10 py-12 px-6"
            style={{ borderTop: '1px solid rgba(92,103,255,0.1)' }}
        >
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Logo */}
                <div
                    className="orbitron text-2xl font-black tracking-widest"
                    style={{
                        background: 'linear-gradient(135deg, #5c67ff, #00f5c4)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    AK.
                </div>

                {/* Copyright */}
                <p className="mono text-xs flex items-center gap-2" style={{ color: '#3d3d5c' }}>
                    Designed & Built with
                    <Heart size={12} style={{ color: '#ff4d6d' }} />
                    by Akash Patel © {new Date().getFullYear()}
                </p>

                {/* Social links */}
                <div className="flex items-center gap-4">
                    {[
                        { icon: Github, href: 'https://github.com/AKASHPATEL123500' },
                        { icon: Mail, href: 'mailto:allahabadkin@gmail.com' },
                    ].map(({ icon: Icon, href }, i) => (
                        <motion.a
                            key={i}
                            href={href}
                            target="_blank"
                            whileHover={{ scale: 1.2, y: -3 }}
                            className="cursor-none transition-colors"
                            style={{ color: '#3d3d5c' }}
                        >
                            <Icon size={18} />
                        </motion.a>
                    ))}
                </div>
            </div>

            {/* Bottom glow line */}
            <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, #5c67ff, transparent)' }}
            />
        </footer>
    )
}