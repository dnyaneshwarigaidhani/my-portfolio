import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaCode, FaBriefcase, FaCopy, FaCheck } from "react-icons/fa";
import { personalInfo } from "../data/resumeData";
import AnimatedSection from "./AnimatedSection";

const highlights = [
  { icon: FaGraduationCap, label: "CGPA",        value: "8.41 / 10" },
  { icon: FaBriefcase,     label: "Internships", value: "2 Completed" },
  { icon: FaCode,          label: "Projects",    value: "9+ Built" },
];

const techShowcase = [
  { name: "Java",         accent: "#E9B769" },
  { name: "React.js",     accent: "#00828F" },
  { name: "Node.js",      accent: "#00828F" },
  { name: "Express.js",   accent: "#E9B769" },
  { name: "MongoDB",      accent: "#00828F" },
  { name: "MySQL",        accent: "#E9B769" },
  { name: "JavaScript",   accent: "#E9B769" },
  { name: "Tailwind CSS", accent: "#00828F" },
  { name: "Bootstrap",    accent: "#00828F" },
  { name: "HTML5 & CSS3", accent: "#E9B769" },
  { name: "REST APIs",    accent: "#00828F" },
  { name: "Git & GitHub", accent: "#E9B769" },
];

export default function About() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-[#00828F] font-mono text-sm uppercase tracking-widest mb-2">Behind the Code</p>
          <h2 className="text-3xl sm:text-4xl font-black" style={{ color: "var(--c-text1)" }}>
            About <span className="shimmer-text">Me</span>
          </h2>
          <div className="mt-4 shimmer-line h-0.5 w-24 mx-auto rounded-full" />
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Left: Structured narrative + Quick info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glow-card rounded-2xl p-7 sm:p-8 border" style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}>
              <div className="space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: "var(--c-text2)" }}>
                <p>
                  I&apos;m a motivated <span className="font-semibold text-[#00828F]">Computer Engineering graduate (2026)</span> from Sanghavi College of Engineering, Nashik with a{" "}
                  <span className="font-semibold text-[#E9B769]">CGPA of 8.41/10</span>, combining strong academic fundamentals with hands-on full-stack software engineering experience.
                </p>
                <p>
                  Having appeared for <span className="font-semibold text-[#00828F]">GATE 2026 (CS &amp; IT)</span> and completed two full-stack internships at{" "}
                  <span className="font-semibold text-[#E9B769]">Yuga Yatra Retail</span> and <span className="font-semibold text-[#E9B769]">Sumago Infotech</span>, I specialize in building responsive, accessible, and database-driven web products using{" "}
                  <span className="font-semibold text-[#00828F]">Java, React.js, Node.js, MySQL, and MongoDB</span>.
                </p>
              </div>
            </div>

            {/* Quick Info + Copy Email */}
            <div
              className="glow-card rounded-2xl p-6 space-y-3 border"
              style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
            >
              {[
                { label: "Name", value: personalInfo.name },
                { label: "Location", value: personalInfo.location },
                { label: "Availability", value: "Open to Full-Stack / Software Roles ✅" },
              ].map((info, i) => (
                <div key={i} className="flex flex-wrap gap-2 sm:gap-4 items-center">
                  <span className="text-[#00828F] font-semibold min-w-[100px] text-sm">{info.label}:</span>
                  <span className="text-sm" style={{ color: "var(--c-text2)" }}>{info.value}</span>
                </div>
              ))}
              <div className="flex flex-wrap gap-2 sm:gap-4 items-center pt-1">
                <span className="text-[#00828F] font-semibold min-w-[100px] text-sm">Email:</span>
                <span className="text-sm break-all" style={{ color: "var(--c-text2)" }}>{personalInfo.email}</span>
                <button
                  onClick={handleCopyEmail}
                  className="es-btn-beam ml-auto cursor-pointer"
                >
                  <span
                    className="es-btn-inner px-3 py-1 text-xs font-semibold"
                    style={{
                      color: copied ? "#4ade80" : "#00828F",
                      backgroundColor: "var(--c-card-dark)",
                    }}
                  >
                    {copied ? <FaCheck size={10} /> : <FaCopy size={10} />}
                    {copied ? "Copied!" : "Copy"}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Highlight Stats + Interactive Tech Stack Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* 3 Stat Cards */}
            <div className="grid grid-cols-3 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
                  className="glow-card rounded-xl p-4 text-center border cursor-default"
                >
                  <div className="flex justify-center mb-2">
                    {React.createElement(item.icon, { className: "text-[#00828F]", size: 20 })}
                  </div>
                  <div className="font-bold text-base sm:text-lg" style={{ color: "var(--c-text1)" }}>{item.value}</div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--c-m50)" }}>{item.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Tech Stack Visual Grid (like reference portfolio's right showcase) */}
            <div
              className="glow-card rounded-2xl p-6 border relative overflow-hidden"
              style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
            >
              {/* Subtle grid backdrop */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(0,130,143,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,130,143,0.18) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                  WebkitMaskImage: "radial-gradient(ellipse 85% 85% at 50% 50%, #000 50%, transparent 100%)",
                  maskImage: "radial-gradient(ellipse 85% 85% at 50% 50%, #000 50%, transparent 100%)",
                }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#00828F]">
                    Core Tech Stack
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full border border-[#E9B769]/30 text-[#E9B769] bg-[#E9B769]/10">
                    Full-Stack Ready
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {techShowcase.map((tech) => (
                    <div
                      key={tech.name}
                      className="skill-tag flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold"
                      style={{
                        backgroundColor: "var(--c-card-dark)",
                        borderColor: `${tech.accent}30`,
                        color: "var(--c-text1)",
                      }}
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: tech.accent }}
                      />
                      <span className="truncate">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
