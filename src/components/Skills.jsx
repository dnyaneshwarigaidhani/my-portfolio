import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaCode,
  FaLayerGroup,
  FaDatabase,
  FaTools,
  FaUsers,
  FaGlobe,
  FaJava,
  FaReact,
  FaNodeJs,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiPostman,
  SiCplusplus,
} from "react-icons/si";
import { skills } from "../data/resumeData";
import AnimatedSection from "./AnimatedSection";

const categoryConfig = {
  "Programming Languages":  { color: "#00828F", icon: FaCode,       short: "Languages" },
  "Frameworks & Libraries": { color: "#E9B769", icon: FaLayerGroup, short: "Frameworks" },
  Databases:                { color: "#00828F", icon: FaDatabase,   short: "Databases" },
  "Tools & Platforms":      { color: "#E9B769", icon: FaTools,      short: "Tools" },
  "Soft Skills":            { color: "#00828F", icon: FaUsers,      short: "Soft Skills" },
  Languages:                { color: "#E9B769", icon: FaGlobe,      short: "Spoken" },
};

const skillIcons = {
  "C++":          SiCplusplus,
  Java:           FaJava,
  Python:         FaPython,
  HTML:           FaHtml5,
  CSS:            FaCss3Alt,
  JavaScript:     FaJs,
  "React.js":     FaReact,
  "Node.js":      FaNodeJs,
  "Express.js":   SiExpress,
  "Tailwind CSS": SiTailwindcss,
  Bootstrap:      FaBootstrap,
  MySQL:          SiMysql,
  MongoDB:        SiMongodb,
  Git:            FaGitAlt,
  GitHub:         FaGithub,
  Postman:        SiPostman,
};

const corePillars = [
  {
    name: "Java & Backend Engineering",
    stack: "Core Java · Servlets · JSP · JDBC · OOP",
    level: 90,
  },
  {
    name: "Frontend & UI Development",
    stack: "React.js · JavaScript · Tailwind CSS · Bootstrap · HTML/CSS",
    level: 88,
  },
  {
    name: "Node.js & REST API Architecture",
    stack: "Node.js · Express.js · EJS · Passport.js · Auth",
    level: 85,
  },
  {
    name: "Databases & Core CS (GATE 2026)",
    stack: "MySQL · MongoDB · DSA · DBMS · OS · Computer Networks",
    level: 86,
  },
];

function CoreProficiencyPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glow-card rounded-2xl p-6 sm:p-7 border mb-8"
      style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#00828F]">
            Core Competency Overview
          </span>
          <h3 className="text-base sm:text-lg font-bold mt-0.5" style={{ color: "var(--c-text1)" }}>
            Full-Stack Engineering Focus
          </h3>
        </div>
        <span className="text-xs px-3 py-1 rounded-full border border-[#E9B769]/30 text-[#E9B769] bg-[#E9B769]/10 font-mono">
          GATE 2026 CS · 8.41 CGPA
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {corePillars.map((pillar, idx) => (
          <div
            key={pillar.name}
            className="rounded-xl p-4 border"
            style={{ backgroundColor: "var(--c-card-dark)", borderColor: "var(--c-border-th)" }}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-sm font-bold" style={{ color: "var(--c-text1)" }}>
                {pillar.name}
              </span>
              <span className="text-xs font-mono font-bold text-[#E9B769]">
                {pillar.level}%
              </span>
            </div>
            <p className="text-[11px] mb-2.5" style={{ color: "var(--c-m50)" }}>
              {pillar.stack}
            </p>
            <div
              className="w-full h-2 rounded-full overflow-hidden"
              style={{ backgroundColor: "rgba(0,130,143,0.14)" }}
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${pillar.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #00828F 0%, #E9B769 100%)" }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function SkillCategoryCard({ category, items, index }) {
  const cfg = categoryConfig[category] || { color: "#00828F", icon: FaCode };
  return (
    <AnimatedSection delay={index * 0.08}>
      <div
        className="glow-card rounded-2xl p-6 border h-full flex flex-col"
        style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
      >
        {/* Header row */}
        <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b" style={{ borderColor: "var(--c-border-th)" }}>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border"
              style={{
                backgroundColor: `${cfg.color}15`,
                borderColor: `${cfg.color}35`,
                color: cfg.color,
              }}
            >
              {React.createElement(cfg.icon, { size: 17 })}
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base" style={{ color: "var(--c-text1)" }}>
                {category}
              </h3>
              <p className="text-[11px]" style={{ color: "var(--c-m40)" }}>
                {items.length} {items.length === 1 ? "skill" : "skills"}
              </p>
            </div>
          </div>
          <span
            className="text-xs px-2.5 py-0.5 rounded-full font-mono"
            style={{ backgroundColor: `${cfg.color}15`, color: cfg.color }}
          >
            {items.length}
          </span>
        </div>

        {/* Skill pills */}
        <div className="flex flex-wrap gap-2">
          {items.map((skill, j) => {
            const SkillIcon = skillIcons[skill];
            return (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 + j * 0.03, type: "spring", stiffness: 280 }}
                className="skill-tag inline-flex items-center gap-1.5 text-xs border px-3 py-1.5 rounded-xl font-medium"
                style={{
                  color: "var(--c-text1)",
                  borderColor: `${cfg.color}35`,
                  backgroundColor: "var(--c-card-dark)",
                }}
              >
                {SkillIcon ? (
                  React.createElement(SkillIcon, { size: 13, style: { color: cfg.color } })
                ) : (
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: cfg.color }}
                  />
                )}
                <span>{skill}</span>
              </motion.span>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = Object.keys(skills);
  const totalSkills = Object.values(skills).reduce((sum, arr) => sum + arr.length, 0);

  const visibleEntries =
    activeCategory === "All"
      ? Object.entries(skills)
      : Object.entries(skills).filter(([cat]) => cat === activeCategory);

  return (
    <section id="skills" className="py-24" style={{ backgroundColor: "var(--c-bg-alt)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <AnimatedSection className="text-center mb-10">
          <p className="text-[#00828F] font-mono text-sm uppercase tracking-widest mb-2">Technical Arsenal</p>
          <h2 className="text-3xl sm:text-4xl font-black" style={{ color: "var(--c-text1)" }}>
            Skills &amp; <span className="shimmer-text">Expertise</span>
          </h2>
          <div className="mt-4 shimmer-line h-0.5 w-24 mx-auto rounded-full" />
          <p className="mt-3 text-sm" style={{ color: "var(--c-m50)" }}>
            {totalSkills} technical, tooling, and collaboration skills across the full stack
          </p>
        </AnimatedSection>

        {/* Category filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button
            onClick={() => setActiveCategory("All")}
            className="es-btn-beam cursor-pointer"
          >
            <span
              className="es-btn-inner px-4 py-2 text-xs font-semibold"
              style={
                activeCategory === "All"
                  ? {
                      background: "linear-gradient(135deg, #00828F, #00a8b8)",
                      color: "#071515",
                    }
                  : {
                      backgroundColor: "var(--c-card)",
                      color: "var(--c-text2)",
                    }
              }
            >
              <span>All</span>
              <span
                className="text-[11px] px-1.5 rounded-full font-mono"
                style={
                  activeCategory === "All"
                    ? { backgroundColor: "rgba(7,21,21,0.22)", color: "#071515" }
                    : { backgroundColor: "rgba(0,130,143,0.15)", color: "#00828F" }
                }
              >
                {totalSkills}
              </span>
            </span>
          </button>

          {categories.map((cat) => {
            const cfg = categoryConfig[cat] || { short: cat };
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="es-btn-beam cursor-pointer"
              >
                <span
                  className="es-btn-inner px-4 py-2 text-xs font-semibold"
                  style={
                    isActive
                      ? {
                          background: "linear-gradient(135deg, #00828F, #00a8b8)",
                          color: "#071515",
                        }
                      : {
                          backgroundColor: "var(--c-card)",
                          color: "var(--c-text2)",
                        }
                  }
                >
                  {cfg.short}
                </span>
              </button>
            );
          })}
        </div>

        {/* Core Proficiency Overview (shown on All) */}
        {activeCategory === "All" && <CoreProficiencyPanel />}

        {/* Bento Skill Category Cards */}
        <div
          className={`grid gap-6 ${
            visibleEntries.length === 1
              ? "max-w-2xl mx-auto grid-cols-1"
              : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleEntries.map(([category, items], i) => (
            <SkillCategoryCard
              key={category}
              category={category}
              items={items}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
