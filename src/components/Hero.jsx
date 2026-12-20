import React, { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-scroll";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaDownload, FaMedium } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { personalInfo } from "../data/resumeData";
import ParticleBackground from "./ParticleBackground";
import TypewriterText from "./TypewriterText";

const TYPEWRITER_WORDS = [
  "Full Stack Developer",
  "Java Backend Engineer",
  "React Frontend Dev",
  "Problem Solver",
  "Open to Work 🚀",
];

const STATS = [
  { value: 8.41, suffix: "", label: "CGPA",           decimals: 2, emoji: "🎓" },
  { value: 9,    suffix: "+", label: "Projects Built", decimals: 0, emoji: "💻" },
  { value: 2,    suffix: "",  label: "Internships",    decimals: 0, emoji: "🏢" },
];

function StatItem({ stat }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const target   = stat.value;
    const duration = 2200;
    const steps    = 60;
    const stepTime = duration / steps;
    let current    = 0;
    const timer = setInterval(() => {
      current += target / steps;
      if (current >= target) { current = target; clearInterval(timer); }
      setCount(parseFloat(current.toFixed(stat.decimals)));
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, stat.value, stat.decimals]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-xs mb-1">{stat.emoji}</div>
      <div className="text-2xl sm:text-3xl font-black count-glow" style={{ color: "#E9B769" }}>
        {count.toFixed(stat.decimals)}{stat.suffix}
      </div>
      <div className="text-xs mt-1 uppercase tracking-widest" style={{ color: "var(--c-m50)" }}>
        {stat.label}
      </div>
    </div>
  );
}

export default function Hero({ onOpenResume }) {
  const socials = [
    { href: personalInfo.github,   icon: FaGithub,   title: "GitHub" },
    { href: personalInfo.linkedin, icon: FaLinkedin, title: "LinkedIn" },
    { href: personalInfo.twitter,  icon: FaXTwitter, title: "X / Twitter" },
    { href: personalInfo.medium,   icon: FaMedium,   title: "Medium" },
    { href: `mailto:${personalInfo.email}`, icon: FaEnvelope, title: "Email" },
  ];

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* ── Particle Network Background ── */}
      <ParticleBackground />

      {/* ── Background gradient orbs ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ backgroundColor: "#00828F" }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ repeat: Infinity, duration: 10, delay: 2, ease: "easeInOut" }}
          className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full blur-3xl"
          style={{ backgroundColor: "#E9B769" }}
        />
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.15, 0.25, 0.15] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-3xl"
          style={{ backgroundColor: "#003F3D" }}
        />
      </div>

      {/* Grid dot overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none z-0"
        style={{ backgroundImage: "radial-gradient(circle, #00828F 1px, transparent 1px)", backgroundSize: "36px 36px" }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-14">

          {/* ── Profile Photo (LEFT) — circular + beam animation ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0"
          >
            <div className="relative">
              {/* Circular outer glow */}
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.06, 1] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full blur-2xl -z-10"
                style={{ background: "radial-gradient(circle, #00828F55, #E9B76922)" }}
              />
              {/* Circular beam border wrapper */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="profile-beam-wrapper cursor-pointer"
              >
                <div className="profile-beam-layer" />
                <div className="profile-beam-inner">
                  <motion.img
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover"
                  />
                </div>
              </motion.div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap"
                style={{ backgroundColor: "var(--c-card)", borderColor: "rgba(0,130,143,0.4)", color: "var(--c-text1)" }}
              >
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Open to Work
              </motion.div>
            </div>
          </motion.div>

          {/* ── Text Content (RIGHT) ── */}
          <div className="text-center lg:text-left flex-1">
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs sm:text-sm mb-3 tracking-widest uppercase text-[#00828F]"
            >
              👋 Hi, I&apos;m
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl lg:text-7xl font-black mb-3 leading-[1.08] tracking-tight"
            >
              <span style={{ color: "#00828F" }}>Dnyaneshwari </span>
              <span style={{ color: "#E9B769" }}>Gaidhani</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-xl sm:text-2xl font-semibold mb-3 h-9"
              style={{ color: "var(--c-text1)" }}
            >
              <TypewriterText words={TYPEWRITER_WORDS} />
            </motion.div>

            {/* Concise value proposition (like reference portfolio) */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="text-sm sm:text-base max-w-xl mx-auto lg:mx-0 mb-5 leading-relaxed"
              style={{ color: "var(--c-m60)" }}
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center justify-center lg:justify-start gap-2 text-sm mb-7"
              style={{ color: "var(--c-m50)" }}
            >
              <FaMapMarkerAlt className="text-[#E9B769]" />
              <span>{personalInfo.location} · B.E. Computer Engineering (2026)</span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start items-center flex-wrap"
            >
              <Link to="projects" smooth duration={600} offset={-64}
                className="es-btn-beam cursor-pointer">
                <span className="es-btn-inner px-7 py-3 bg-[#E9B769] text-[#071515] font-bold">
                  View My Work
                </span>
              </Link>
              <Link to="contact" smooth duration={600} offset={-64}
                className="es-btn-beam cursor-pointer">
                <span
                  className="es-btn-inner px-7 py-3 font-semibold text-[#00828F]"
                  style={{ backgroundColor: "var(--c-bg)" }}
                >
                  Get in Touch
                </span>
              </Link>
              <button onClick={onOpenResume}
                className="es-btn-beam cursor-pointer">
                <span
                  className="es-btn-inner px-7 py-3 font-semibold"
                  style={{ backgroundColor: "var(--c-card)", color: "var(--c-text1)" }}
                >
                  <FaDownload size={13} className="text-[#E9B769]" />
                  View Resume
                </span>
              </button>
            </motion.div>
          </div>

        </div>

        {/* ── Social Icons (Centered on Hero / first page) ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-12 flex justify-center gap-4"
        >
          {socials.map((s) => (
            <motion.a key={s.title} href={s.href} target="_blank" rel="noreferrer" title={s.title}
              whileHover={{ scale: 1.12, y: -3, opacity: 1 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              className="social-icon-btn w-11 h-11">
              {s.icon && React.createElement(s.icon, { size: 19 })}
            </motion.a>
          ))}
        </motion.div>

        {/* ── Animated Stats Bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-10 flex justify-center"
        >
          <div
            className="glow-card inline-flex items-center gap-10 sm:gap-16 px-10 py-5 rounded-2xl border"
            style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)", backdropFilter: "blur(12px)" }}
          >
            {STATS.map((stat, i) => (
              <div key={i} className="flex items-center gap-6 sm:gap-10">
                <StatItem stat={stat} />
                {i < STATS.length - 1 && (
                  <div className="w-px h-10 hidden sm:block" style={{ backgroundColor: "var(--c-border)" }} />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 z-10"
      >
        <span className="text-[11px] tracking-widest uppercase" style={{ color: "var(--c-m30)" }}>Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="w-0.5 h-7 rounded-full"
          style={{ background: "linear-gradient(to bottom, #00828F, transparent)" }}
        />
      </motion.div>
    </section>
  );
}
