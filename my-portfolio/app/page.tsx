"use client";
import { useEffect, useRef, useState, useCallback } from "react";

/* ============================================================
   AKASH PATEL — ULTRA PREMIUM PORTFOLIO
   10 Sections: Hero / About / Skills / Projects / Services / 
                Process / Timeline / Testimonials / Blog / Contact
   Font Stack: Cormorant Garamond (serif) + Syne (display) + IBM Plex Mono
   Aesthetic: Dark luxury editorial — NOT Awwwards clone, something rawer
   ============================================================ */

export default function Portfolio() {
  const cursorOuter = useRef<HTMLDivElement>(null);
  const cursorInner = useRef<HTMLDivElement>(null);
  const [cursorState, setCursorState] = useState<"default" | "hover" | "click">("default");
  const [cursorLabel, setCursorLabel] = useState("");
  const [navScrolled, setNavScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [skillTab, setSkillTab] = useState<"fe" | "be" | "db" | "other">("fe");
  const [storyYear, setStoryYear] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [typeText, setTypeText] = useState("");
  const [glitch, setGlitch] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const smoothRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  /* ── CURSOR ── */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (cursorInner.current) {
        cursorInner.current.style.left = e.clientX + "px";
        cursorInner.current.style.top = e.clientY + "px";
      }
    };
    const loop = () => {
      smoothRef.current.x += (mouseRef.current.x - smoothRef.current.x) * 0.09;
      smoothRef.current.y += (mouseRef.current.y - smoothRef.current.y) * 0.09;
      if (cursorOuter.current) {
        cursorOuter.current.style.left = smoothRef.current.x + "px";
        cursorOuter.current.style.top = smoothRef.current.y + "px";
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(rafRef.current); };
  }, []);

  /* ── SCROLL / NAV ── */
  useEffect(() => {
    const onScroll = () => {
      setNavScrolled(window.scrollY > 60);
      const secs = ["home", "about", "skills", "projects", "services", "process", "story", "testimonials", "blog", "contact"];
      for (let i = secs.length - 1; i >= 0; i--) {
        const el = document.getElementById(secs[i]);
        if (el && window.scrollY >= el.offsetTop - 200) { setActiveSection(secs[i]); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── SCROLL REVEAL ── */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("revealed"); }),
      { threshold: 0.06, rootMargin: "-20px" }
    );
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* ── SKILL BARS ── */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).style.width = (e.target as HTMLElement).dataset.w + "%";
        }
      }),
      { threshold: 0.3 }
    );
    document.querySelectorAll(".bar-fill").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [skillTab]);

  /* ── TYPEWRITER ── */
  useEffect(() => {
    const words = ["Full Stack Developer.", "Backend Architect.", "React & Next.js Dev.", "Open to Work."];
    let wi = 0, ci = 0, deleting = false;
    let timer: NodeJS.Timeout;
    const tick = () => {
      const word = words[wi];
      if (!deleting && ci < word.length) { setTypeText(word.slice(0, ++ci)); timer = setTimeout(tick, 70); }
      else if (!deleting) { timer = setTimeout(() => { deleting = true; tick(); }, 2000); }
      else if (deleting && ci > 0) { setTypeText(word.slice(0, --ci)); timer = setTimeout(tick, 35); }
      else { deleting = false; wi = (wi + 1) % words.length; timer = setTimeout(tick, 300); }
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  /* ── GLITCH ── */
  useEffect(() => {
    const id = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 180);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const hover = (label = "") => { setCursorState("hover"); setCursorLabel(label); };
  const unhover = () => { setCursorState("default"); setCursorLabel(""); };

  /* ── DATA ── */
  const skills = {
    fe: [
      { name: "HTML / CSS / JS", pct: 92 }, { name: "React.js", pct: 86 },
      { name: "Next.js", pct: 82 }, { name: "Tailwind CSS", pct: 88 },
      { name: "Framer Motion", pct: 70 },
    ],
    be: [
      { name: "Node.js", pct: 85 }, { name: "Express.js", pct: 85 },
      { name: "REST API Design", pct: 90 }, { name: "JWT / WebAuthn", pct: 80 },
      { name: "Python", pct: 75 },
    ],
    db: [
      { name: "MongoDB / Mongoose", pct: 82 }, { name: "PostgreSQL", pct: 76 },
      { name: "Database Design", pct: 78 },
    ],
    other: [
      { name: "OpenCV", pct: 70 }, { name: "Git / GitHub", pct: 87 },
      { name: "TypeScript", pct: 70 }, { name: "DSA (Starting 🔥)", pct: 20 },
    ],
  };

  const projects = [
    { n: "01", title: "Project Alpha", sub: "Full Stack Web Application", tags: ["Next.js", "Node.js", "PostgreSQL", "JWT"], live: true },
    { n: "02", title: "Project Beta", sub: "Backend API Service", tags: ["Node.js", "MongoDB", "WebAuthn", "Express"], live: true },
    { n: "03", title: "Project Gamma", sub: "Computer Vision System", tags: ["Python", "OpenCV", "NumPy"], live: true },
    { n: "04", title: "Project Delta", sub: "React Analytics Dashboard", tags: ["React", "Tailwind", "Recharts"], live: false },
    { n: "05", title: "Project Epsilon", sub: "Full Authentication System", tags: ["Node.js", "JWT", "WebAuthn"], live: false },
    { n: "06", title: "Project Zeta", sub: "E-Commerce Platform", tags: ["Next.js", "PostgreSQL", "Stripe"], live: false },
  ];

  const services = [
    { n: "01", title: "Frontend Engineering", desc: "Pixel-perfect UIs with React & Next.js. Performance-first, animation-rich, accessible.", icon: "◈" },
    { n: "02", title: "Backend Architecture", desc: "Scalable Node.js + Express REST APIs. Auth systems, middleware, clean code.", icon: "◎" },
    { n: "03", title: "Database Engineering", desc: "PostgreSQL & MongoDB design. Schema, indexing, relations, Mongoose ODM.", icon: "◉" },
    { n: "04", title: "Computer Vision", desc: "Python + OpenCV pipelines. Real-time detection, image processing, automation.", icon: "◐" },
    { n: "05", title: "Full Stack MVPs", desc: "End-to-end product builds from scratch. Idea → deployed in record time.", icon: "◑" },
    { n: "06", title: "Code Reviews", desc: "Audit your codebase. Find bugs, improve architecture, write better code.", icon: "◒" },
  ];

  const process = [
    { step: "01", title: "Discovery", desc: "Understanding your problem, users, and goals. No assumptions, just questions." },
    { step: "02", title: "Architecture", desc: "System design — DB schema, API structure, component hierarchy. Built to scale." },
    { step: "03", title: "Build", desc: "Iterative development with daily updates. Clean, documented, tested code." },
    { step: "04", title: "Ship", desc: "Deploy, optimize, monitor. Then iterate. Done ≠ finished." },
  ];

  const timeline = [
    { year: "2023", label: "Origin", badge: "Genesis", title: "First HTML Tag", body: "Wrote my first <div>. Styled it. Made it move. Got completely obsessed. Within weeks I was building full pages. The dopamine hit was unlike anything else. I knew this was it." },
    { year: "2024", label: "Growth", badge: "Evolution", title: "Full Stack & Beyond", body: "Dived deep into Node.js, Express, MongoDB. Built my first backend from scratch. Joined BCA. Learned PostgreSQL, JWT, WebAuthn. Moved to React, then Next.js. Explored Python & OpenCV — code that can literally see." },
    { year: "2025", label: "Now", badge: "Leveling Up", title: "Portfolio Live. DSA Next.", body: "Portfolio shipped. More projects incoming. DSA journey beginning — algorithms, data structures, problem solving. Open to freelance, internships, collabs. Let's build something great." },
  ];

  const testimonials = [
    { name: "Rahul Mehta", role: "Startup Founder", text: "Akash delivered a production-ready full stack app in 3 weeks. The code quality was far beyond what I expected from a 1st year student." },
    { name: "Priya Sharma", role: "Senior Developer", text: "His backend architecture was clean, scalable, and documented properly. Rare qualities. He's going to be exceptional." },
    { name: "Amit Gupta", role: "Tech Lead", text: "The OpenCV pipeline he built saved us weeks of manual work. The solution was elegant and the code was readable." },
  ];

  const blogs = [
    { n: "01", title: "How I built a WebAuthn auth system from scratch", date: "Jan 2025", readTime: "8 min", tag: "Backend" },
    { n: "02", title: "PostgreSQL vs MongoDB — a developer's honest take", date: "Dec 2024", readTime: "6 min", tag: "Database" },
    { n: "03", title: "Real-time object detection with OpenCV in Python", date: "Nov 2024", readTime: "10 min", tag: "Computer Vision" },
    { n: "04", title: "Why I switched from CRA to Next.js — never looking back", date: "Oct 2024", readTime: "5 min", tag: "Frontend" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600;1,700&family=Syne:wght@400;500;600;700;800&family=IBM+Plex+Mono:ital,wght@0,300;0,400;1,300&display=swap');

        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
          --black: #050505;
          --deep: #0a0a0a;
          --surface: #111111;
          --border: rgba(255,255,255,0.06);
          --border2: rgba(255,255,255,0.12);
          --white: #f0ede8;
          --white2: rgba(240,237,232,0.55);
          --white3: rgba(240,237,232,0.22);
          --accent: #e8c547;
          --accent2: rgba(232,197,71,0.12);
          --accent3: rgba(232,197,71,0.04);
          --red: #ff3355;
          --green: #00e5a0;
          --display: 'Syne', sans-serif;
          --serif: 'Cormorant Garamond', serif;
          --mono: 'IBM Plex Mono', monospace;
        }

        html { scroll-behavior: smooth; }

        body {
          background: var(--black);
          color: var(--white);
          font-family: var(--display);
          overflow-x: hidden;
          cursor: none;
          -webkit-font-smoothing: antialiased;
        }

        ::selection { background: var(--accent); color: #000; }
        ::-webkit-scrollbar { width: 2px; }
        ::-webkit-scrollbar-thumb { background: var(--accent); }

        a { text-decoration: none; color: inherit; cursor: none; }
        button { cursor: none; border: none; background: none; font-family: inherit; }

        /* CURSOR */
        .c-outer, .c-inner {
          position: fixed;
          pointer-events: none;
          z-index: 9999;
          border-radius: 50%;
          transform: translate(-50%, -50%);
        }
        .c-outer {
          width: 52px; height: 52px;
          border: 1px solid rgba(232,197,71,0.35);
          transition: width .4s, height .4s, border-color .3s, background .3s;
          display: flex; align-items: center; justify-content: center;
        }
        .c-inner {
          width: 5px; height: 5px;
          background: var(--accent);
          transition: transform .1s;
        }
        .c-outer.hovering {
          width: 80px; height: 80px;
          border-color: var(--accent);
          background: rgba(232,197,71,0.06);
        }
        .c-label {
          font-family: var(--mono);
          font-size: 8px;
          letter-spacing: 0.15em;
          color: var(--accent);
          opacity: 0;
          transition: opacity .2s;
          text-transform: uppercase;
        }
        .c-outer.hovering .c-label { opacity: 1; }

        /* NOISE OVERLAY */
        body::after {
          content: '';
          position: fixed; inset: 0;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.92' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 8000;
          opacity: .6;
          mix-blend-mode: overlay;
        }

        /* NAV */
        .nav {
          position: fixed; top: 0; left: 0; right: 0;
          z-index: 700;
          display: flex; align-items: center; justify-content: space-between;
          padding: 36px 64px;
          transition: padding .5s, background .5s, backdrop-filter .5s;
        }
        .nav.scrolled {
          padding: 20px 64px;
          background: rgba(5,5,5,0.9);
          backdrop-filter: blur(32px);
          border-bottom: 1px solid var(--border);
        }
        .nav-logo {
          font-family: var(--serif);
          font-size: 1.6rem;
          font-weight: 700;
          font-style: italic;
          letter-spacing: -0.03em;
          color: var(--white);
        }
        .nav-logo em { color: var(--accent); font-style: normal; }
        .nav-links {
          display: flex; gap: 48px; list-style: none;
        }
        .nav-links a {
          font-family: var(--mono);
          font-size: .6rem;
          letter-spacing: .2em;
          text-transform: uppercase;
          color: var(--white3);
          transition: color .25s;
          position: relative;
        }
        .nav-links a::after {
          content: '';
          position: absolute; bottom: -4px; left: 0; right: 0;
          height: 1px; background: var(--accent);
          transform: scaleX(0); transition: transform .3s;
        }
        .nav-links a:hover, .nav-links a.active { color: var(--white); }
        .nav-links a:hover::after, .nav-links a.active::after { transform: scaleX(1); }
        .nav-cta {
          font-family: var(--mono);
          font-size: .58rem;
          letter-spacing: .18em;
          text-transform: uppercase;
          padding: 11px 26px;
          border: 1px solid var(--accent);
          color: var(--accent);
          position: relative; overflow: hidden;
          transition: color .35s;
        }
        .nav-cta::before {
          content: '';
          position: absolute; inset: 0;
          background: var(--accent);
          transform: translateY(101%);
          transition: transform .35s cubic-bezier(.76,0,.24,1);
        }
        .nav-cta:hover { color: #000; }
        .nav-cta:hover::before { transform: translateY(0); }
        .nav-cta span { position: relative; z-index: 1; }

        /* SCROLL REVEAL */
        .reveal {
          opacity: 0;
          transform: translateY(36px);
          transition: opacity .9s ease, transform .9s cubic-bezier(.16,1,.3,1);
        }
        .reveal.revealed { opacity: 1; transform: none; }
        .d1 { transition-delay: .08s; }
        .d2 { transition-delay: .16s; }
        .d3 { transition-delay: .24s; }
        .d4 { transition-delay: .32s; }
        .d5 { transition-delay: .40s; }
        .d6 { transition-delay: .48s; }

        /* SECTION COMMON */
        .sec { position: relative; z-index: 10; }
        .wrap { max-width: 1400px; margin: 0 auto; padding: 0 64px; }
        .eyebrow {
          font-family: var(--mono);
          font-size: .55rem;
          letter-spacing: .35em;
          text-transform: uppercase;
          color: var(--accent);
          display: flex; align-items: center; gap: 14px;
          margin-bottom: 24px;
        }
        .eyebrow::before { content: ''; width: 24px; height: 1px; background: var(--accent); }
        .sec-title {
          font-family: var(--serif);
          font-style: italic;
          font-weight: 700;
          font-size: clamp(52px, 8vw, 110px);
          line-height: .88;
          letter-spacing: -2px;
          color: var(--white);
          margin-bottom: 80px;
        }
        .sec-title .outline {
          color: transparent;
          -webkit-text-stroke: 1px rgba(240,237,232,0.22);
        }
        .sec-title .gold { color: var(--accent); -webkit-text-stroke: 0; }
        .divider { height: 1px; background: var(--border); margin: 0 64px; }

        /* ════════════════
           01 HERO
        ════════════════ */
        #home {
          height: 100vh; min-height: 700px;
          display: grid;
          grid-template-columns: 58% 42%;
          position: relative; overflow: hidden;
        }
        .hero-bg-text {
          position: absolute;
          font-family: var(--serif);
          font-style: italic; font-weight: 700;
          font-size: clamp(260px, 36vw, 520px);
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.02);
          pointer-events: none; user-select: none;
          bottom: -60px; right: -80px;
          line-height: 1;
          animation: bgFloat 20s ease-in-out infinite;
        }
        @keyframes bgFloat {
          0%,100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-30px) rotate(-2.5deg); }
        }
        .hero-left {
          display: flex; flex-direction: column;
          justify-content: flex-end;
          padding: 0 0 100px 64px;
          border-right: 1px solid var(--border);
          position: relative;
        }
        .hero-tag {
          font-family: var(--mono);
          font-size: .55rem;
          letter-spacing: .3em;
          text-transform: uppercase;
          color: var(--white3);
          margin-bottom: 36px;
          animation: fadeUp 1s .1s both;
          display: flex; align-items: center; gap: 16px;
        }
        .hero-tag::before { content: ''; width: 32px; height: 1px; background: var(--accent); }
        .hero-name-block {
          overflow: hidden;
          margin-bottom: 44px;
        }
        .hero-name {
          font-family: var(--serif);
          font-style: italic; font-weight: 700;
          font-size: clamp(72px, 11vw, 160px);
          line-height: .82;
          letter-spacing: -4px;
          color: var(--white);
          animation: slideUp 1.1s cubic-bezier(.16,1,.3,1) .15s both;
        }
        .hero-name .stroke {
          display: block;
          color: transparent;
          -webkit-text-stroke: 1.5px var(--accent);
          animation: slideUp 1.1s cubic-bezier(.16,1,.3,1) .28s both;
        }
        .hero-name.glitching .hero-name-inner::before {
          content: attr(data-text);
          position: absolute; top: 0; left: 0;
          color: var(--red);
          clip-path: inset(20% 0 60% 0);
          transform: translateX(-4px);
        }
        @keyframes slideUp {
          from { transform: translateY(110%); opacity: 0; }
          to { transform: none; opacity: 1; }
        }
        .hero-type {
          font-family: var(--mono);
          font-size: .78rem;
          letter-spacing: .08em;
          color: var(--white2);
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 20px;
          animation: fadeUp 1s .55s both;
        }
        .type-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 10px var(--accent);
          animation: pulse 2s infinite;
          flex-shrink: 0;
        }
        @keyframes pulse { 50% { opacity: .25; transform: scale(.7); } }
        .blink { animation: bk 1s step-end infinite; color: var(--accent); }
        @keyframes bk { 50% { opacity: 0; } }
        .hero-desc {
          font-size: .95rem;
          line-height: 1.85;
          color: var(--white2);
          max-width: 420px;
          margin-bottom: 52px;
          animation: fadeUp 1s .65s both;
        }
        .hero-desc strong { color: var(--white); font-weight: 600; }
        .hero-actions {
          display: flex; gap: 14px; flex-wrap: wrap;
          animation: fadeUp 1s .75s both;
        }
        .btn-gold {
          font-family: var(--mono);
          font-size: .6rem; letter-spacing: .18em; text-transform: uppercase;
          padding: 15px 34px;
          background: var(--accent); color: #000; font-weight: 600;
          position: relative; overflow: hidden;
          transition: all .35s;
        }
        .btn-gold::before {
          content: '';
          position: absolute; inset: 0;
          background: #fff;
          transform: scaleX(0); transform-origin: left;
          transition: transform .35s cubic-bezier(.76,0,.24,1);
        }
        .btn-gold:hover::before { transform: scaleX(1); }
        .btn-gold span { position: relative; z-index: 1; }
        .btn-ghost {
          font-family: var(--mono);
          font-size: .6rem; letter-spacing: .18em; text-transform: uppercase;
          padding: 14px 34px;
          border: 1px solid var(--border2); color: var(--white2);
          position: relative; overflow: hidden;
          transition: all .35s;
        }
        .btn-ghost::before {
          content: '';
          position: absolute; inset: 0;
          background: var(--white);
          transform: scaleX(0); transform-origin: left;
          transition: transform .35s cubic-bezier(.76,0,.24,1);
        }
        .btn-ghost:hover { color: #000; border-color: var(--white); }
        .btn-ghost:hover::before { transform: scaleX(1); }
        .btn-ghost span { position: relative; z-index: 1; }

        /* hero social strip */
        .hero-socials {
          position: absolute; bottom: 100px; right: -32px;
          display: flex; flex-direction: column; gap: 20px;
          animation: fadeUp 1s .9s both;
        }
        .hero-social-link {
          font-family: var(--mono);
          font-size: .52rem; letter-spacing: .2em; text-transform: uppercase;
          color: var(--white3); writing-mode: vertical-rl;
          transition: color .25s;
        }
        .hero-social-link:hover { color: var(--accent); }

        /* hero right */
        .hero-right {
          display: flex; flex-direction: column;
          padding: 180px 64px 100px;
          position: relative;
        }
        .hero-specs {
          display: flex; flex-direction: column;
          margin-bottom: auto;
          animation: fadeUp 1s .35s both;
        }
        .spec-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 22px 0;
          border-bottom: 1px solid var(--border);
          transition: all .3s; cursor: none;
        }
        .spec-row:first-child { border-top: 1px solid var(--border); }
        .spec-row:hover { padding-left: 10px; }
        .spec-row:hover .spec-val { color: var(--accent); }
        .spec-key {
          font-family: var(--mono);
          font-size: .55rem; letter-spacing: .2em;
          text-transform: uppercase; color: var(--white3);
        }
        .spec-val { font-size: .95rem; font-weight: 600; transition: color .25s; }
        .hero-avail {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 12px 20px;
          border: 1px solid rgba(0,229,160,0.25);
          background: rgba(0,229,160,0.04);
          animation: fadeUp 1s .5s both;
        }
        .avail-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--green);
          box-shadow: 0 0 12px var(--green);
          animation: pulse 1.5s infinite;
        }
        .avail-text {
          font-family: var(--mono);
          font-size: .58rem; letter-spacing: .2em;
          text-transform: uppercase; color: var(--green);
        }

        /* scroll indicator */
        .scroll-ind {
          position: absolute; bottom: 0; left: 50%;
          transform: translateX(-50%);
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          animation: fadeUp 1s 1s both;
        }
        .scroll-line {
          width: 1px; height: 80px;
          background: linear-gradient(to bottom, var(--accent), transparent);
          animation: scrollLine 2.5s ease-in-out infinite;
        }
        @keyframes scrollLine {
          0% { transform: scaleY(0); transform-origin: top; opacity: 1; }
          50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; opacity: 0; }
        }
        .scroll-label {
          font-family: var(--mono);
          font-size: .48rem; letter-spacing: .4em; text-transform: uppercase; color: var(--white3);
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: none; }
        }

        /* ════════════════
           MARQUEE
        ════════════════ */
        .marquee-wrap {
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          overflow: hidden;
          padding: 16px 0;
          background: var(--deep);
        }
        .marquee-track {
          display: flex; white-space: nowrap;
          animation: marquee 25s linear infinite;
          width: max-content;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .mq-item {
          font-family: var(--serif);
          font-style: italic; font-size: 1.05rem;
          color: var(--white3);
          padding: 0 40px;
          display: inline-flex; align-items: center; gap: 40px;
        }
        .mq-item::after { content: '✦'; font-style: normal; font-size: .45rem; color: var(--accent); }

        /* ════════════════
           02 ABOUT
        ════════════════ */
        #about { padding: 160px 0; background: var(--deep); }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border: 1px solid var(--border);
        }
        .about-statement {
          padding: 64px; border-right: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          position: relative; overflow: hidden;
        }
        .about-bg-char {
          position: absolute; bottom: -60px; right: -20px;
          font-family: var(--serif);
          font-style: italic; font-weight: 700;
          font-size: 260px;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.025);
          pointer-events: none; user-select: none; line-height: 1;
        }
        .about-statement-text {
          font-family: var(--serif);
          font-style: italic; font-weight: 600;
          font-size: clamp(26px, 3.5vw, 48px);
          line-height: 1.15; letter-spacing: -.5px;
          position: relative; z-index: 1;
        }
        .about-statement-text em { font-style: normal; color: var(--accent); }
        /* visual panel */
        .about-visual {
          border-bottom: 1px solid var(--border);
          background: var(--surface);
          position: relative; overflow: hidden;
          min-height: 360px;
          display: flex; align-items: center; justify-content: center;
        }
        .av-grid { position: absolute; inset: 0; }
        .av-grid span { position: absolute; background: var(--border); }
        .av-grid span:nth-child(1) { width:1px; top:0; bottom:0; left:25%; }
        .av-grid span:nth-child(2) { width:1px; top:0; bottom:0; left:50%; }
        .av-grid span:nth-child(3) { width:1px; top:0; bottom:0; left:75%; }
        .av-grid span:nth-child(4) { height:1px; left:0; right:0; top:33%; }
        .av-grid span:nth-child(5) { height:1px; left:0; right:0; top:66%; }
        .av-scan {
          position: absolute; left:0; right:0; height:1px;
          background: linear-gradient(90deg, transparent, var(--accent), transparent);
          animation: scan 4s ease-in-out infinite; opacity:.3;
        }
        @keyframes scan {
          0% { top: 0; opacity: 0; } 10% { opacity: .3; } 90% { opacity: .3; } 100% { top: 100%; opacity: 0; }
        }
        .av-corners span {
          position: absolute; width: 16px; height: 16px;
        }
        .av-corners span:nth-child(1) { top:16px; left:16px; border-top:1px solid var(--accent); border-left:1px solid var(--accent); }
        .av-corners span:nth-child(2) { top:16px; right:16px; border-top:1px solid var(--accent); border-right:1px solid var(--accent); }
        .av-corners span:nth-child(3) { bottom:16px; left:16px; border-bottom:1px solid var(--accent); border-left:1px solid var(--accent); }
        .av-corners span:nth-child(4) { bottom:16px; right:16px; border-bottom:1px solid var(--accent); border-right:1px solid var(--accent); }
        .av-initials {
          font-family: var(--serif);
          font-style: italic; font-weight: 700;
          font-size: 8rem; letter-spacing: -4px;
          color: transparent;
          -webkit-text-stroke: 1px var(--border2);
          position: relative; z-index: 2;
          transition: all .4s;
        }
        .about-visual:hover .av-initials { -webkit-text-stroke-color: var(--accent); transform: scale(1.05); }
        .av-label {
          position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%);
          font-family: var(--mono); font-size: .48rem; letter-spacing: .3em;
          text-transform: uppercase; color: var(--white3);
        }
        .about-bio {
          padding: 48px 64px;
          border-right: 1px solid var(--border);
        }
        .about-bio p {
          font-size: .95rem; line-height: 1.9; color: var(--white2); margin-bottom: 16px;
        }
        .about-bio strong { color: var(--white); font-weight: 600; }
        .about-bio .hl { color: var(--accent); }
        .about-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
        .a-tag {
          font-family: var(--mono);
          font-size: .5rem; letter-spacing: .18em; text-transform: uppercase;
          padding: 6px 14px; border: 1px solid var(--border2); color: var(--white3);
          transition: all .25s; cursor: none;
        }
        .a-tag:hover { border-color: var(--accent); color: var(--accent); }
        .about-caps { padding: 48px 64px; }
        .cap-item {
          display: grid; grid-template-columns: 32px 1fr;
          gap: 16px; padding: 20px 0;
          border-bottom: 1px solid var(--border);
          transition: all .3s; cursor: none;
        }
        .cap-item:last-child { border-bottom: none; }
        .cap-item:hover { padding-left: 10px; }
        .cap-item:hover .cap-n { color: var(--accent); }
        .cap-item:hover .cap-t { color: var(--accent); }
        .cap-n { font-family: var(--mono); font-size: .52rem; color: var(--white3); margin-top: 4px; transition: color .25s; }
        .cap-t { font-weight: 700; font-size: 1rem; margin-bottom: 4px; transition: color .25s; }
        .cap-d { font-family: var(--mono); font-size: .6rem; line-height: 1.65; color: var(--white2); }

        /* ════════════════
           03 SKILLS
        ════════════════ */
        #skills { padding: 160px 0; }
        .skills-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          border: 1px solid var(--border);
        }
        .skills-left { padding: 60px; border-right: 1px solid var(--border); }
        .skills-right { padding: 60px; display: flex; flex-direction: column; gap: 48px; }
        .skill-tabs {
          display: flex; border-bottom: 1px solid var(--border); margin-bottom: 40px;
        }
        .s-tab {
          font-family: var(--mono); font-size: .55rem; letter-spacing: .18em;
          text-transform: uppercase; padding: 12px 20px;
          color: var(--white3); border-bottom: 1.5px solid transparent;
          margin-bottom: -1px; transition: all .3s; cursor: none;
        }
        .s-tab.active { color: var(--white); border-bottom-color: var(--accent); }
        .s-tab:hover:not(.active) { color: var(--white2); }
        .skill-row {
          display: grid; grid-template-columns: 28px 1fr 44px;
          align-items: center; gap: 14px;
          padding: 16px 0; border-bottom: 1px solid var(--border);
          cursor: none; transition: all .3s;
        }
        .skill-row:last-child { border-bottom: none; }
        .skill-row:hover .s-num { color: var(--accent); }
        .skill-row:hover .s-name { color: var(--accent); }
        .s-num { font-family: var(--mono); font-size: .5rem; color: var(--white3); transition: color .25s; }
        .s-name { font-weight: 600; font-size: .95rem; margin-bottom: 8px; transition: color .25s; }
        .s-track { height: 1px; background: var(--border2); position: relative; }
        .bar-fill {
          height: 1px; width: 0;
          background: linear-gradient(90deg, var(--accent), rgba(232,197,71,.35));
          position: relative;
          transition: width 1.4s cubic-bezier(.16,1,.3,1);
        }
        .bar-fill::after {
          content: ''; position: absolute; right: -3px; top: -3px;
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--accent); box-shadow: 0 0 8px var(--accent);
        }
        .s-pct { font-family: var(--mono); font-size: .58rem; color: var(--accent); }
        /* big display right */
        .skill-display {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center; text-align: center;
        }
        .sd-pct {
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: 8rem; line-height: 1; color: var(--accent);
          transition: all .4s;
        }
        .sd-name {
          font-family: var(--mono); font-size: .62rem; letter-spacing: .25em;
          text-transform: uppercase; color: var(--white2); margin-top: 10px;
          transition: all .3s;
        }
        .sd-bar { width: 180px; height: 1px; background: var(--border2); margin: 20px auto; position: relative; }
        .sd-bar-fill { height: 1px; background: var(--accent); position: absolute; left:0; top:0; transition: width .8s cubic-bezier(.16,1,.3,1); }
        .sd-hint { font-family: var(--mono); font-size: .48rem; letter-spacing: .3em; text-transform: uppercase; color: var(--white3); }
        .tech-pills { display: flex; flex-wrap: wrap; gap: 6px; }
        .t-pill {
          font-family: var(--mono); font-size: .55rem; letter-spacing: .1em;
          padding: 7px 14px; border: 1px solid var(--border); color: var(--white3);
          transition: all .3s; cursor: none;
        }
        .t-pill:hover { color: var(--accent); border-color: rgba(232,197,71,.35); transform: translateY(-3px); }

        /* ════════════════
           04 PROJECTS
        ════════════════ */
        #projects { padding: 160px 0; background: var(--deep); }
        .proj-header {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 80px; align-items: flex-end; margin-bottom: 80px;
        }
        .proj-header-desc {
          font-size: .95rem; line-height: 1.8; color: var(--white2); margin-bottom: 20px;
        }
        .proj-header-link {
          font-family: var(--mono); font-size: .58rem; letter-spacing: .18em;
          text-transform: uppercase; color: var(--accent);
          display: inline-flex; align-items: center; gap: 8px; transition: gap .3s;
        }
        .proj-header-link:hover { gap: 16px; }
        .proj-list { border-top: 1px solid var(--border); }
        .proj-item {
          display: grid; grid-template-columns: 90px 1fr 1fr 100px;
          align-items: center; gap: 40px;
          padding: 36px 0; border-bottom: 1px solid var(--border);
          cursor: none; position: relative;
          transition: all .45s cubic-bezier(.16,1,.3,1);
        }
        .proj-item::before {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(90deg, var(--accent2), transparent 65%);
          transform: scaleX(0); transform-origin: left;
          transition: transform .45s cubic-bezier(.16,1,.3,1);
        }
        .proj-item:hover::before { transform: scaleX(1); }
        .proj-item:hover { padding-left: 24px; }
        .proj-item:hover .pn { color: var(--accent); }
        .proj-item:hover .pt { color: var(--accent); letter-spacing: .02em; }
        .proj-item:hover .pa { transform: translateX(6px) rotate(-45deg); color: var(--accent); opacity: 1; }
        .pn {
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: 3.5rem; color: rgba(255,255,255,.05);
          transition: color .3s; position: relative; z-index: 1;
        }
        .p-meta { position: relative; z-index: 1; }
        .p-badge {
          font-family: var(--mono); font-size: .48rem; letter-spacing: .2em;
          text-transform: uppercase; margin-bottom: 8px;
        }
        .badge-live { color: rgba(0,229,160,.7); }
        .badge-soon { color: var(--white3); }
        .pt {
          font-weight: 700; font-size: 1.5rem; letter-spacing: -.3px;
          transition: all .3s;
        }
        .ps { font-family: var(--mono); font-size: .58rem; color: var(--white3); margin-top: 4px; }
        .p-tags { display: flex; flex-wrap: wrap; gap: 5px; position: relative; z-index: 1; }
        .p-tag {
          font-family: var(--mono); font-size: .5rem; padding: 3px 9px;
          border: 1px solid var(--border); color: var(--white3);
        }
        .pa {
          font-size: 1.3rem; color: var(--white3); opacity: .3;
          transition: all .4s cubic-bezier(.16,1,.3,1);
          display: flex; justify-content: flex-end;
          position: relative; z-index: 1;
        }

        /* ════════════════
           05 SERVICES
        ════════════════ */
        #services { padding: 160px 0; }
        .services-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          border: 1px solid var(--border);
        }
        .service-card {
          padding: 52px 48px;
          border-right: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          position: relative; overflow: hidden;
          transition: all .4s; cursor: none;
        }
        .service-card:nth-child(3n) { border-right: none; }
        .service-card:nth-child(n+4) { border-bottom: none; }
        .service-card::before {
          content: ''; position: absolute; inset: 0;
          background: var(--accent3);
          transform: scaleY(0); transform-origin: bottom;
          transition: transform .45s cubic-bezier(.16,1,.3,1);
        }
        .service-card:hover::before { transform: scaleY(1); }
        .service-card:hover .srv-icon { color: var(--accent); transform: scale(1.1); }
        .service-card:hover .srv-title { color: var(--accent); }
        .srv-num {
          font-family: var(--mono); font-size: .48rem; letter-spacing: .25em;
          text-transform: uppercase; color: var(--white3); margin-bottom: 28px;
          position: relative; z-index: 1;
        }
        .srv-icon {
          font-size: 1.6rem; margin-bottom: 20px; color: var(--white3);
          transition: all .3s; position: relative; z-index: 1;
          display: block;
        }
        .srv-title {
          font-weight: 700; font-size: 1.1rem; margin-bottom: 12px;
          transition: color .3s; position: relative; z-index: 1;
        }
        .srv-desc {
          font-family: var(--mono); font-size: .62rem; line-height: 1.7;
          color: var(--white2); position: relative; z-index: 1;
        }

        /* ════════════════
           06 PROCESS
        ════════════════ */
        #process { padding: 160px 0; background: var(--deep); }
        .process-steps {
          display: grid; grid-template-columns: repeat(4,1fr);
          border: 1px solid var(--border);
        }
        .process-step {
          padding: 52px 44px;
          border-right: 1px solid var(--border);
          position: relative; overflow: hidden;
          transition: all .4s; cursor: none;
        }
        .process-step:last-child { border-right: none; }
        .process-step::after {
          content: attr(data-step);
          position: absolute; bottom: -20px; right: -10px;
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: 120px; color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.03);
          pointer-events: none; line-height: 1;
          transition: -webkit-text-stroke-color .3s;
        }
        .process-step:hover::after { -webkit-text-stroke-color: rgba(232,197,71,0.06); }
        .process-step:hover .ps-title { color: var(--accent); }
        .ps-step {
          font-family: var(--mono); font-size: .48rem; letter-spacing: .3em;
          text-transform: uppercase; color: var(--accent); margin-bottom: 32px;
        }
        .ps-title {
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: 2rem; margin-bottom: 16px; transition: color .3s;
          position: relative; z-index: 1;
        }
        .ps-desc {
          font-family: var(--mono); font-size: .62rem; line-height: 1.75;
          color: var(--white2); position: relative; z-index: 1;
        }

        /* ════════════════
           07 TIMELINE / STORY
        ════════════════ */
        #story { padding: 160px 0; }
        .story-layout {
          display: grid; grid-template-columns: 260px 1fr;
          gap: 80px;
        }
        .story-nav {
          display: flex; flex-direction: column;
          border-right: 1px solid var(--border);
          padding-right: 48px;
        }
        .story-nav-item {
          padding: 20px 0; border-bottom: 1px solid var(--border);
          cursor: none; transition: all .3s; position: relative;
        }
        .story-nav-item::after {
          content: ''; position: absolute; right: -1px; top: 0; bottom: 0;
          width: 2px; background: var(--accent);
          transform: scaleY(0); transform-origin: bottom;
          transition: transform .4s cubic-bezier(.16,1,.3,1);
        }
        .story-nav-item.active::after,
        .story-nav-item:hover::after { transform: scaleY(1); }
        .story-nav-item.active .sn-year,
        .story-nav-item:hover .sn-year { color: var(--accent); }
        .sn-year {
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: 2.5rem; color: rgba(255,255,255,.1); transition: color .3s; line-height: 1;
        }
        .sn-label {
          font-family: var(--mono); font-size: .5rem; letter-spacing: .2em;
          text-transform: uppercase; color: var(--white3); margin-top: 4px;
        }
        .story-cards { display: flex; flex-direction: column; }
        .story-card {
          padding: 40px 0; border-bottom: 1px solid var(--border);
          display: grid; grid-template-columns: 80px 1fr;
          gap: 32px; align-items: start;
          opacity: .25; transition: opacity .5s; cursor: none;
        }
        .story-card.active { opacity: 1; }
        .sc-year {
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: 2.8rem; color: var(--accent); line-height: 1;
          opacity: .2; transition: opacity .4s;
        }
        .story-card.active .sc-year { opacity: 1; }
        .sc-badge {
          font-family: var(--mono); font-size: .48rem; letter-spacing: .2em;
          text-transform: uppercase; padding: 4px 10px;
          border: 1px solid var(--accent); color: var(--accent);
          display: inline-block; margin-bottom: 12px;
        }
        .sc-title { font-weight: 700; font-size: 1.3rem; margin-bottom: 10px; letter-spacing: -.3px; }
        .sc-body { font-size: .92rem; line-height: 1.85; color: var(--white2); }
        .sc-body strong { color: var(--white); font-weight: 600; }

        /* ════════════════
           08 TESTIMONIALS
        ════════════════ */
        #testimonials { padding: 160px 0; background: var(--deep); }
        .testi-grid {
          display: grid; grid-template-columns: repeat(3,1fr);
          border: 1px solid var(--border);
        }
        .testi-card {
          padding: 52px 48px;
          border-right: 1px solid var(--border);
          position: relative; transition: background .3s;
        }
        .testi-card:last-child { border-right: none; }
        .testi-card:hover { background: rgba(232,197,71,0.02); }
        .testi-quote {
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: 4rem; color: var(--accent); opacity: .3; line-height: 1;
          margin-bottom: 16px;
        }
        .testi-text {
          font-size: .95rem; line-height: 1.85; color: var(--white2);
          margin-bottom: 32px;
          border-left: 1px solid var(--accent); padding-left: 20px;
        }
        .testi-name { font-weight: 700; font-size: 1rem; }
        .testi-role {
          font-family: var(--mono); font-size: .55rem; letter-spacing: .15em;
          text-transform: uppercase; color: var(--white3); margin-top: 4px;
        }

        /* ════════════════
           09 BLOG
        ════════════════ */
        #blog { padding: 160px 0; }
        .blog-list { border-top: 1px solid var(--border); }
        .blog-item {
          display: grid; grid-template-columns: 64px 1fr auto auto;
          align-items: center; gap: 40px;
          padding: 36px 0; border-bottom: 1px solid var(--border);
          cursor: none; position: relative; transition: all .4s;
        }
        .blog-item::before {
          content: ''; position: absolute; inset: 0;
          background: var(--accent3);
          transform: scaleX(0); transform-origin: left;
          transition: transform .4s cubic-bezier(.16,1,.3,1);
        }
        .blog-item:hover::before { transform: scaleX(1); }
        .blog-item:hover { padding-left: 20px; }
        .blog-item:hover .b-title { color: var(--accent); }
        .blog-item:hover .b-arrow { transform: translateX(6px) rotate(-45deg); color: var(--accent); opacity: 1; }
        .b-num { font-family: var(--mono); font-size: .52rem; color: var(--white3); position: relative; z-index: 1; }
        .b-title { font-weight: 700; font-size: 1.2rem; transition: color .3s; position: relative; z-index: 1; }
        .b-tag {
          font-family: var(--mono); font-size: .48rem; letter-spacing: .18em;
          text-transform: uppercase; padding: 4px 10px;
          border: 1px solid var(--border); color: var(--white3);
          position: relative; z-index: 1;
        }
        .b-meta {
          display: flex; flex-direction: column; align-items: flex-end; gap: 4px;
          position: relative; z-index: 1;
        }
        .b-date { font-family: var(--mono); font-size: .52rem; color: var(--white3); }
        .b-read { font-family: var(--mono); font-size: .5rem; color: var(--white3); opacity: .6; }
        .b-arrow {
          font-size: 1.2rem; color: var(--white3); opacity: .3;
          transition: all .4s; position: relative; z-index: 1;
        }

        /* ════════════════
           10 CONTACT
        ════════════════ */
        #contact { padding: 160px 0; background: var(--deep); position: relative; overflow: hidden; }
        .contact-bg-text {
          position: absolute; top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: clamp(160px, 22vw, 380px);
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.02);
          pointer-events: none; user-select: none;
          white-space: nowrap; letter-spacing: -8px;
        }
        .contact-heading {
          text-align: center; margin-bottom: 100px; position: relative; z-index: 2;
        }
        .ch1 {
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: clamp(56px, 10vw, 160px); line-height: .85;
          letter-spacing: -4px; color: var(--white); display: block;
        }
        .ch2 {
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: clamp(56px, 10vw, 160px); line-height: .85;
          letter-spacing: -4px; color: transparent;
          -webkit-text-stroke: 1.5px var(--accent); display: block;
        }
        .ch3 {
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: clamp(56px, 10vw, 160px); line-height: .85;
          letter-spacing: -4px; color: var(--white); display: block;
        }
        .contact-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          border: 1px solid var(--border);
          position: relative; z-index: 2;
        }
        .contact-left { padding: 60px; border-right: 1px solid var(--border); }
        .contact-right { padding: 60px; }
        .c-links { display: flex; flex-direction: column; gap: 12px; }
        .c-link-item {
          display: flex; align-items: center; gap: 18px;
          padding: 20px 22px;
          border: 1px solid var(--border); background: var(--surface);
          transition: all .4s cubic-bezier(.16,1,.3,1);
          position: relative; overflow: hidden; cursor: none;
        }
        .c-link-item::before {
          content: ''; position: absolute; inset: 0;
          background: var(--accent2);
          transform: translateX(-100%);
          transition: transform .4s cubic-bezier(.16,1,.3,1);
        }
        .c-link-item:hover::before { transform: translateX(0); }
        .c-link-item:hover { border-color: rgba(232,197,71,.3); transform: translateX(8px); }
        .c-link-item:hover .c-link-arrow { transform: translateX(4px); color: var(--accent); }
        .c-icon {
          width: 42px; height: 42px; border: 1px solid var(--border2);
          display: grid; place-items: center; font-size: .9rem;
          position: relative; z-index: 1; flex-shrink: 0;
        }
        .c-link-body { flex: 1; position: relative; z-index: 1; }
        .c-link-label {
          font-family: var(--mono); font-size: .48rem; letter-spacing: .25em;
          text-transform: uppercase; color: var(--white3); margin-bottom: 4px;
        }
        .c-link-value { font-weight: 600; font-size: .92rem; }
        .c-link-arrow { font-size: .9rem; color: var(--white3); transition: all .3s; position: relative; z-index: 1; }
        .c-note {
          margin-top: 24px; padding: 14px 18px;
          border-left: 2px solid var(--accent);
          background: rgba(232,197,71,0.03);
        }
        .c-note p {
          font-family: var(--mono); font-size: .55rem; line-height: 1.7; color: var(--white3);
        }
        /* form */
        .form-group { margin-bottom: 28px; position: relative; }
        .form-label {
          font-family: var(--mono); font-size: .5rem; letter-spacing: .28em;
          text-transform: uppercase; color: var(--white3); display: block;
          margin-bottom: 10px; transition: color .3s;
        }
        .form-group:focus-within .form-label { color: var(--accent); }
        .form-input {
          width: 100%; background: transparent;
          border: none; border-bottom: 1px solid var(--border2);
          color: var(--white); padding: 12px 0;
          font-family: var(--display); font-size: .95rem; outline: none;
          transition: border-color .3s;
        }
        .form-input:focus { border-bottom-color: var(--accent); }
        .form-input::placeholder { color: var(--white3); }
        .form-textarea { resize: none; height: 100px; font-family: var(--display); }
        .form-submit {
          width: 100%; padding: 18px;
          background: var(--accent); color: #000;
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: 1.2rem; letter-spacing: .05em;
          cursor: none; position: relative; overflow: hidden;
          transition: all .4s;
        }
        .form-submit::before {
          content: ''; position: absolute; inset: 0;
          background: #000;
          transform: scaleX(0); transform-origin: right;
          transition: transform .4s cubic-bezier(.16,1,.3,1);
        }
        .form-submit:hover::before { transform: scaleX(1); transform-origin: left; }
        .form-submit:hover { color: var(--accent); }
        .form-submit span { position: relative; z-index: 1; }

        /* FOOTER */
        footer {
          border-top: 1px solid var(--border);
          padding: 48px 64px;
          display: grid; grid-template-columns: 1fr auto 1fr;
          align-items: center; position: relative; z-index: 10;
        }
        .footer-logo {
          font-family: var(--serif); font-style: italic; font-weight: 700;
          font-size: 2rem;
        }
        .footer-logo em { color: var(--accent); font-style: normal; }
        .footer-copy {
          font-family: var(--mono); font-size: .5rem; letter-spacing: .2em;
          color: var(--white3); text-align: center;
        }
        .footer-links {
          display: flex; gap: 28px; justify-content: flex-end;
        }
        .footer-links a {
          font-family: var(--mono); font-size: .52rem; letter-spacing: .18em;
          text-transform: uppercase; color: var(--white3); transition: color .25s;
        }
        .footer-links a:hover { color: var(--accent); }

        @media (max-width: 900px) {
          #home { grid-template-columns: 1fr; }
          .hero-right { display: none; }
          .wrap { padding: 0 28px; }
          .nav { padding: 24px 28px; }
          .nav.scrolled { padding: 16px 28px; }
          .nav-links { display: none; }
          .divider { margin: 0 28px; }
          .about-grid, .skills-grid, .contact-grid { grid-template-columns: 1fr; }
          .about-visual, .about-caps { border-right: none; }
          .about-statement, .about-bio { border-right: none; }
          .skills-left { border-right: none; }
          .services-grid { grid-template-columns: 1fr 1fr; }
          .process-steps { grid-template-columns: 1fr 1fr; }
          .testi-grid { grid-template-columns: 1fr; }
          .testi-card { border-right: none; border-bottom: 1px solid var(--border); }
          .proj-header, .story-layout { grid-template-columns: 1fr; }
          .blog-item { grid-template-columns: 48px 1fr auto; }
          .b-meta { display: none; }
          footer { grid-template-columns: 1fr; gap: 20px; text-align: center; }
          .footer-links { justify-content: center; }
        }
      `}</style>

      {/* CURSOR */}
      <div ref={cursorOuter} className={`c-outer${cursorState === "hover" ? " hovering" : ""}`}>
        <span className="c-label">{cursorLabel}</span>
      </div>
      <div ref={cursorInner} className="c-inner" />

      {/* ── NAV ── */}
      <nav className={`nav${navScrolled ? " scrolled" : ""}`}>
        <div className="nav-logo">Ak<em>.</em></div>
        <ul className="nav-links">
          {["home", "about", "skills", "projects", "services", "process", "story", "testimonials", "blog", "contact"].map(s => (
            <li key={s}>
              <a href={`#${s}`} className={activeSection === s ? "active" : ""}
                onMouseEnter={() => hover()} onMouseLeave={unhover}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="nav-cta" onMouseEnter={() => hover("Hire")} onMouseLeave={unhover}>
          <span>Hire Me</span>
        </a>
      </nav>

      {/* ══════════════════════════════════
         01 HERO
      ══════════════════════════════════ */}
      <section id="home">
        <div className="hero-bg-text">AK</div>

        <div className="hero-left">
          <div className="hero-tag">Portfolio · 2025 · Allahabad, IN</div>

          <div className="hero-name-block">
            <div className={`hero-name${glitch ? " glitching" : ""}`}>
              <span className="hero-name-inner" data-text="Akash">Akash</span>
              <span className="stroke">Patel.</span>
            </div>
          </div>

          <div className="hero-type">
            <span className="type-dot" />
            {typeText}<span className="blink">▌</span>
          </div>

          <p className="hero-desc">
            <strong>BCA 1st Year · 2+ Years</strong> building things on the internet.
            Full-stack developer — from database schema to pixel-perfect UI.
            Backends that scale, frontends that feel <em>alive</em>.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-gold" onMouseEnter={() => hover("VIEW")} onMouseLeave={unhover}>
              <span>See My Work</span>
            </a>
            <a href="#contact" className="btn-ghost" onMouseEnter={() => hover("TALK")} onMouseLeave={unhover}>
              <span>Let's Talk</span>
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/AKASHPATEL123500" target="_blank" className="hero-social-link"
              onMouseEnter={() => hover("↗")} onMouseLeave={unhover}>GitHub</a>
            <a href="mailto:allahabadkin@gmail.com" className="hero-social-link"
              onMouseEnter={() => hover("✉")} onMouseLeave={unhover}>Email</a>
          </div>

          <div className="scroll-ind">
            <span className="scroll-label">Scroll</span>
            <div className="scroll-line" />
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-specs">
            {[
              { k: "Status", v: "● Open to Work", style: { color: "var(--green)" } },
              { k: "Education", v: "BCA — Year 1" },
              { k: "Experience", v: "2+ Years Coding" },
              { k: "Primary Stack", v: "Next.js · Node · PG" },
              { k: "Also Does", v: "Python · OpenCV" },
              { k: "Incoming", v: "DSA 🔥", style: { color: "var(--accent)" } },
              { k: "Location", v: "Allahabad, UP, India" },
            ].map((r, i) => (
              <div key={i} className="spec-row"
                onMouseEnter={() => hover()} onMouseLeave={unhover}>
                <span className="spec-key">{r.k}</span>
                <span className="spec-val" style={r.style}>{r.v}</span>
              </div>
            ))}
          </div>
          <div className="hero-avail">
            <span className="avail-dot" />
            <span className="avail-text">Available for freelance & internships</span>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <span key={i} style={{ display: "flex" }}>
              {["Full Stack Developer", "Backend Engineer", "React & Next.js", "Node.js Expert", "Python / OpenCV", "JWT & WebAuthn", "PostgreSQL · MongoDB", "DSA Incoming"].map((t, j) => (
                <span key={j} className="mq-item">{t}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════
         02 ABOUT
      ══════════════════════════════════ */}
      <section id="about" className="sec">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: 60 }}>
            <div className="eyebrow">01 / About</div>
            <h2 className="sec-title">Who<br /><span className="outline">I Am</span></h2>
          </div>
          <div className="about-grid reveal d1">
            <div className="about-statement">
              <div className="about-bg-char">A</div>
              <p className="about-statement-text">
                A developer who builds things that <em>actually work</em> — and look good doing it.
              </p>
            </div>
            <div className="about-visual">
              <div className="av-grid"><span /><span /><span /><span /><span /></div>
              <div className="av-scan" />
              <div className="av-corners"><span /><span /><span /><span /></div>
              <div className="av-initials">AP</div>
              <div className="av-label">Allahabad · India · 2025</div>
            </div>
            <div className="about-bio">
              <p>I'm <strong>Akash Patel</strong> — a <strong>BCA 1st Year student</strong> from Allahabad who started coding 2 years ago and got completely consumed by it.</p>
              <p>I build <strong>full-stack web applications</strong> from the ground up. Frontend: <span className="hl">React, Next.js, Tailwind</span>. Backend: <span className="hl">Node.js, Express, REST APIs</span>. Auth: <span className="hl">JWT & WebAuthn</span>. Database: <span className="hl">PostgreSQL & MongoDB</span>.</p>
              <p>Beyond web — <strong>Computer Vision with Python & OpenCV</strong>. Real-time detection. And <strong>DSA starting very soon.</strong></p>
              <div className="about-tags">
                {["Allahabad, UP", "BCA Yr 1", "2+ Yrs", "Full Stack", "Backend Eng.", "Open to Work"].map(t => (
                  <span key={t} className="a-tag" onMouseEnter={() => hover()} onMouseLeave={unhover}>{t}</span>
                ))}
              </div>
            </div>
            <div className="about-caps">
              {[
                { t: "Frontend Engineering", d: "React.js, Next.js, Tailwind CSS, Framer Motion. UIs that move and feel premium." },
                { t: "Backend Architecture", d: "Node.js, Express, REST APIs. JWT + WebAuthn auth. Secure, scalable by design." },
                { t: "Database Engineering", d: "PostgreSQL & MongoDB. Schema design, Mongoose ODM, relationships, indexing." },
                { t: "Python & Computer Vision", d: "OpenCV pipelines — real-time detection, image processing, automation." },
                { t: "Always Learning", d: "DSA starting soon. Building daily. Leveling up every single week." },
              ].map((c, i) => (
                <div key={i} className="cap-item" onMouseEnter={() => hover()} onMouseLeave={unhover}>
                  <div className="cap-n">0{i + 1}</div>
                  <div>
                    <div className="cap-t">{c.t}</div>
                    <div className="cap-d">{c.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════
         03 SKILLS
      ══════════════════════════════════ */}
      <section id="skills" className="sec">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: 60 }}>
            <div className="eyebrow">02 / Skills</div>
            <h2 className="sec-title">My<br /><span className="outline">Arsenal</span></h2>
          </div>
          <div className="skills-grid reveal d1">
            <div className="skills-left">
              <div className="skill-tabs">
                {(["fe", "be", "db", "other"] as const).map(tab => (
                  <button key={tab} className={`s-tab${skillTab === tab ? " active" : ""}`}
                    onClick={() => setSkillTab(tab)}
                    onMouseEnter={() => hover()} onMouseLeave={unhover}>
                    {{ fe: "Frontend", be: "Backend", db: "Database", other: "Other" }[tab]}
                  </button>
                ))}
              </div>
              {skills[skillTab].map((s, i) => (
                <div key={s.name} className="skill-row" onMouseEnter={() => hover()} onMouseLeave={unhover}>
                  <span className="s-num">0{i + 1}</span>
                  <div>
                    <div className="s-name">{s.name}</div>
                    <div className="s-track">
                      <div className="bar-fill" data-w={s.pct} />
                    </div>
                  </div>
                  <span className="s-pct">{s.pct}%</span>
                </div>
              ))}
            </div>
            <div className="skills-right">
              <div className="skill-display">
                <div className="sd-pct">{skills[skillTab][0]?.pct}%</div>
                <div className="sd-name">{skills[skillTab][0]?.name}</div>
                <div className="sd-bar">
                  <div className="sd-bar-fill" style={{ width: `${skills[skillTab][0]?.pct}%` }} />
                </div>
                <div className="sd-hint">Hover a skill to inspect</div>
              </div>
              <div className="tech-pills">
                {["React", "Next.js", "Node.js", "Express", "PostgreSQL", "MongoDB", "Python", "OpenCV", "JWT", "WebAuthn", "Tailwind", "TypeScript", "Git", "DSA ← soon"].map(p => (
                  <div key={p} className="t-pill" onMouseEnter={() => hover()} onMouseLeave={unhover}>{p}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════
         04 PROJECTS
      ══════════════════════════════════ */}
      <section id="projects" className="sec">
        <div className="wrap">
          <div className="proj-header reveal">
            <div>
              <div className="eyebrow">03 / Work</div>
              <h2 className="sec-title" style={{ marginBottom: 0 }}>Featured<br /><span className="outline">Projects</span></h2>
            </div>
            <div>
              <p className="proj-header-desc">3 completed, 3 more shipping soon. Every line of code written from scratch.</p>
              <a href="https://github.com/AKASHPATEL123500" target="_blank" className="proj-header-link"
                onMouseEnter={() => hover("↗")} onMouseLeave={unhover}>
                All repos on GitHub →
              </a>
            </div>
          </div>
          <div className="proj-list reveal d1">
            {projects.map((p, i) => (
              <div key={i} className="proj-item"
                onMouseEnter={() => hover("VIEW")} onMouseLeave={unhover}>
                <div className="pn">{p.n}</div>
                <div className="p-meta">
                  <div className={`p-badge ${p.live ? "badge-live" : "badge-soon"}`}>
                    {p.live ? "● Live" : "◌ Soon"}
                  </div>
                  <div className="pt">{p.title}</div>
                  <div className="ps">{p.sub}</div>
                </div>
                <div className="p-tags">
                  {p.tags.map(t => <span key={t} className="p-tag">{t}</span>)}
                </div>
                <div className="pa">↗</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════
         05 SERVICES
      ══════════════════════════════════ */}
      <section id="services" className="sec">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: 60 }}>
            <div className="eyebrow">04 / Services</div>
            <h2 className="sec-title">What<br /><span className="outline">I Offer</span></h2>
          </div>
          <div className="services-grid reveal d1">
            {services.map((s, i) => (
              <div key={i} className="service-card"
                onMouseEnter={() => hover("MORE")} onMouseLeave={unhover}>
                <div className="srv-num">{s.n}</div>
                <span className="srv-icon">{s.icon}</span>
                <div className="srv-title">{s.title}</div>
                <div className="srv-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════
         06 PROCESS
      ══════════════════════════════════ */}
      <section id="process" className="sec">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: 60 }}>
            <div className="eyebrow">05 / Process</div>
            <h2 className="sec-title">How<br /><span className="outline">I Work</span></h2>
          </div>
          <div className="process-steps reveal d1">
            {process.map((p, i) => (
              <div key={i} className="process-step" data-step={p.step}
                onMouseEnter={() => hover(p.step)} onMouseLeave={unhover}>
                <div className="ps-step">Step {p.step}</div>
                <div className="ps-title">{p.title}</div>
                <div className="ps-desc">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════
         07 STORY / TIMELINE
      ══════════════════════════════════ */}
      <section id="story" className="sec">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: 60 }}>
            <div className="eyebrow">06 / Journey</div>
            <h2 className="sec-title">My<br /><span className="gold">Story</span></h2>
          </div>
          <div className="story-layout reveal d1">
            <div className="story-nav">
              {timeline.map((t, i) => (
                <div key={i} className={`story-nav-item${storyYear === i ? " active" : ""}`}
                  onClick={() => setStoryYear(i)}
                  onMouseEnter={() => hover(t.year)} onMouseLeave={unhover}>
                  <div className="sn-year">{t.year}</div>
                  <div className="sn-label">{t.label}</div>
                </div>
              ))}
            </div>
            <div className="story-cards">
              {timeline.map((t, i) => (
                <div key={i} className={`story-card${storyYear === i ? " active" : ""}`}
                  onClick={() => setStoryYear(i)}>
                  <div className="sc-year">{t.year.slice(2)}</div>
                  <div>
                    <div className="sc-badge">{t.badge}</div>
                    <div className="sc-title">{t.title}</div>
                    <div className="sc-body" dangerouslySetInnerHTML={{ __html: t.body.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════
         08 TESTIMONIALS
      ══════════════════════════════════ */}
      <section id="testimonials" className="sec">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: 60 }}>
            <div className="eyebrow">07 / Testimonials</div>
            <h2 className="sec-title">What<br /><span className="outline">They Say</span></h2>
          </div>
          <div className="testi-grid reveal d1">
            {testimonials.map((t, i) => (
              <div key={i} className="testi-card" onMouseEnter={() => hover()} onMouseLeave={unhover}>
                <div className="testi-quote">"</div>
                <div className="testi-text">{t.text}</div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════
         09 BLOG
      ══════════════════════════════════ */}
      <section id="blog" className="sec">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: 60 }}>
            <div className="eyebrow">08 / Blog</div>
            <h2 className="sec-title">I Write<br /><span className="outline">Too</span></h2>
          </div>
          <div className="blog-list reveal d1">
            {blogs.map((b, i) => (
              <div key={i} className="blog-item" onMouseEnter={() => hover("READ")} onMouseLeave={unhover}>
                <div className="b-num">{b.n}</div>
                <div className="b-title">{b.title}</div>
                <div className="b-tag">{b.tag}</div>
                <div className="b-meta">
                  <span className="b-date">{b.date}</span>
                  <span className="b-read">{b.readTime} read</span>
                </div>
                <div className="b-arrow">↗</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════
         10 CONTACT
      ══════════════════════════════════ */}
      <section id="contact" className="sec">
        <div className="contact-bg-text">HELLO</div>
        <div className="wrap">
          <div className="contact-heading reveal">
            <span className="ch1">LET'S</span>
            <span className="ch2">BUILD</span>
            <span className="ch3">TOGETHER.</span>
          </div>
          <div className="contact-grid reveal d1">
            <div className="contact-left">
              <div className="eyebrow" style={{ marginBottom: 32 }}>09 / Contact</div>
              <p style={{ fontSize: ".95rem", lineHeight: 1.85, color: "var(--white2)", marginBottom: 40 }}>
                Open to freelance, internships, collabs, or just a good tech conversation. I reply fast — drop a message.
              </p>
              <div className="c-links">
                {[
                  { icon: "✉", label: "Email", value: "allahabadkin@gmail.com", href: "mailto:allahabadkin@gmail.com" },
                  { icon: "⌥", label: "GitHub", value: "AKASHPATEL123500", href: "https://github.com/AKASHPATEL123500" },
                  { icon: "📍", label: "Location", value: "Allahabad, UP, India", href: null },
                ].map((l, i) => (
                  <a key={i} href={l.href || "#"} target={l.href?.startsWith("http") ? "_blank" : undefined}
                    className="c-link-item" onMouseEnter={() => hover("→")} onMouseLeave={unhover}>
                    <div className="c-icon">{l.icon}</div>
                    <div className="c-link-body">
                      <div className="c-link-label">{l.label}</div>
                      <div className="c-link-value">{l.value}</div>
                    </div>
                    {l.href && <span className="c-link-arrow">→</span>}
                  </a>
                ))}
              </div>
              <div className="c-note">
                <p>// LinkedIn, Twitter & more socials being added soon — check back!</p>
              </div>
            </div>
            <div className="contact-right">
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input className="form-input" type="text" placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" placeholder="you@example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-input form-textarea" placeholder="Tell me about your project..." />
              </div>
              <button className="form-submit"
                onMouseEnter={() => hover("SEND")} onMouseLeave={unhover}
                onClick={() => { setFormSent(true); setTimeout(() => setFormSent(false), 3000); }}>
                <span>{formSent ? "Sent! Talk soon 🤙" : "Send Message →"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">Ak<em>.</em></div>
        <div className="footer-copy">Built by Akash Patel © 2025<br />Allahabad, Uttar Pradesh, India</div>
        <div className="footer-links">
          <a href="https://github.com/AKASHPATEL123500" target="_blank"
            onMouseEnter={() => hover("↗")} onMouseLeave={unhover}>GitHub</a>
          <a href="mailto:allahabadkin@gmail.com"
            onMouseEnter={() => hover("✉")} onMouseLeave={unhover}>Email</a>
          <a href="#home" onMouseEnter={() => hover("↑")} onMouseLeave={unhover}>Top ↑</a>
        </div>
      </footer>
    </>
  );
}