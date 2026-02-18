'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper, { SectionTitle } from './SectionWrapper'
import { Mail, Github, Send, MapPin, Loader2 } from 'lucide-react'

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [sending, setSending] = useState(false)
    const [sent, setSent] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSending(true)
        // Simulate send — replace with your API
        await new Promise(r => setTimeout(r, 1500))
        setSending(false)
        setSent(true)
        setForm({ name: '', email: '', message: '' })
        setTimeout(() => setSent(false), 4000)
    }

    const inputStyle = {
        width: '100%',
        background: 'rgba(13, 13, 26, 0.8)',
        border: '1px solid rgba(92,103,255,0.2)',
        color: '#e8e8ff',
        padding: '14px 18px',
        fontFamily: "'Space Mono', monospace",
        fontSize: '0.8rem',
        outline: 'none',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        letterSpacing: '0.05em',
    } as const

    return (
        <SectionWrapper id="contact">
            <SectionTitle tag="Get In Touch" title="Let's" accent="Connect" />

            <div className="grid lg:grid-cols-2 gap-20 items-start">
                {/* Left info */}
                <div>
                    <p className="mono text-sm leading-relaxed mb-10" style={{ color: '#6b6b8a' }}>
                        {'>'} I'm always open to new opportunities, collaborations, or just a good tech chat.
                        Whether you need a full-stack app built or just want to connect — reach out!
                    </p>

                    <div className="space-y-6">
                        {[
                            { icon: Mail, label: 'Email', value: 'allahabadkin@gmail.com', href: 'mailto:allahabadkin@gmail.com' },
                            { icon: Github, label: 'GitHub', value: 'AKASHPATEL123500', href: 'https://github.com/AKASHPATEL123500' },
                            { icon: MapPin, label: 'Location', value: 'Allahabad, Uttar Pradesh, IN', href: null },
                        ].map(({ icon: Icon, label, value, href }) => (
                            <motion.div
                                key={label}
                                whileHover={{ x: 10 }}
                                className="flex items-center gap-4 cursor-none"
                            >
                                <div
                                    className="w-10 h-10 flex items-center justify-center"
                                    style={{
                                        background: 'rgba(92,103,255,0.1)',
                                        border: '1px solid rgba(92,103,255,0.2)',
                                    }}
                                >
                                    <Icon size={18} style={{ color: '#5c67ff' }} />
                                </div>
                                <div>
                                    <div className="mono text-xs mb-0.5" style={{ color: '#3d3d5c', letterSpacing: '2px', textTransform: 'uppercase' }}>
                                        {label}
                                    </div>
                                    {href ? (
                                        <a href={href} target="_blank" className="mono text-sm" style={{ color: '#e8e8ff', textDecoration: 'none' }}>
                                            {value}
                                        </a>
                                    ) : (
                                        <span className="mono text-sm" style={{ color: '#e8e8ff' }}>{value}</span>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Social coming soon */}
                    <div
                        className="mt-10 p-4 border"
                        style={{ borderColor: 'rgba(92,103,255,0.15)', background: 'rgba(92,103,255,0.03)' }}
                    >
                        <p className="mono text-xs" style={{ color: '#3d3d5c' }}>
                            {'// '}
                            <span style={{ color: '#6b6b8a' }}>
                                LinkedIn, Twitter & more social links coming soon...
                            </span>
                        </p>
                    </div>
                </div>

                {/* Right form */}
                <div
                    className="neon-border p-8 relative overflow-hidden"
                    style={{ background: 'rgba(13, 13, 26, 0.7)' }}
                >
                    <div
                        className="absolute top-0 left-0 right-0 h-px"
                        style={{ background: 'linear-gradient(90deg, transparent, #5c67ff, #00f5c4, transparent)' }}
                    />

                    {sent ? (
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex flex-col items-center justify-center h-64 text-center"
                        >
                            <div
                                className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                                style={{ background: 'rgba(0,245,196,0.1)', border: '1px solid #00f5c4' }}
                            >
                                <Send size={24} style={{ color: '#00f5c4' }} />
                            </div>
                            <h3 className="orbitron font-bold text-lg mb-2" style={{ color: '#00f5c4' }}>
                                Message Sent!
                            </h3>
                            <p className="mono text-xs" style={{ color: '#6b6b8a' }}>
                                I'll get back to you soon. Thanks!
                            </p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {[
                                { field: 'name', label: 'Your Name', type: 'text', placeholder: 'Akash Patel' },
                                { field: 'email', label: 'Your Email', type: 'email', placeholder: 'you@example.com' },
                            ].map(({ field, label, type, placeholder }) => (
                                <div key={field}>
                                    <label className="mono text-xs block mb-2" style={{ color: '#5c67ff', letterSpacing: '2px', textTransform: 'uppercase' }}>
                                        {label}
                                    </label>
                                    <input
                                        type={type}
                                        placeholder={placeholder}
                                        value={form[field as keyof typeof form]}
                                        onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                                        required
                                        style={inputStyle}
                                        onFocus={e => {
                                            e.target.style.borderColor = '#5c67ff'
                                            e.target.style.boxShadow = '0 0 20px rgba(92,103,255,0.2)'
                                        }}
                                        onBlur={e => {
                                            e.target.style.borderColor = 'rgba(92,103,255,0.2)'
                                            e.target.style.boxShadow = 'none'
                                        }}
                                    />
                                </div>
                            ))}

                            <div>
                                <label className="mono text-xs block mb-2" style={{ color: '#5c67ff', letterSpacing: '2px', textTransform: 'uppercase' }}>
                                    Message
                                </label>
                                <textarea
                                    placeholder="Tell me about your project or just say hi..."
                                    rows={5}
                                    value={form.message}
                                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                                    required
                                    style={{ ...inputStyle, resize: 'none' }}
                                    onFocus={e => {
                                        e.target.style.borderColor = '#5c67ff'
                                        e.target.style.boxShadow = '0 0 20px rgba(92,103,255,0.2)'
                                    }}
                                    onBlur={e => {
                                        e.target.style.borderColor = 'rgba(92,103,255,0.2)'
                                        e.target.style.boxShadow = 'none'
                                    }}
                                />
                            </div>

                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={sending}
                                className="btn-primary w-full flex items-center justify-center gap-2"
                            >
                                <span className="flex items-center gap-2">
                                    {sending ? (
                                        <>
                                            <Loader2 size={16} className="animate-spin" /> Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={16} /> Send Message
                                        </>
                                    )}
                                </span>
                            </motion.button>
                        </form>
                    )}
                </div>
            </div>
        </SectionWrapper>
    )
}