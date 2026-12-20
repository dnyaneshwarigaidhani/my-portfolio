import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTimes, FaStar, FaCode } from "react-icons/fa";
import { projects, personalInfo } from "../data/resumeData";
import AnimatedSection from "./AnimatedSection";

const langColors = {
  Java: "#b07219", JavaScript: "#f1e05a", HTML: "#e34c26",
  CSS: "#563d7c", "React.js": "#61dafb", "Node.js": "#68a063",
  "Tailwind CSS": "#38bdf8", "Framer Motion": "#a855f7",
  Bootstrap: "#7952b3", MySQL: "#00758f", MongoDB: "#47a248",
  Vite: "#646cff", Python: "#3572a5", "Express.js": "#8ecae6",
  "Passport.js": "#34d399", EJS: "#a91e50", Servlets: "#b07219",
  JDBC: "#d97706", "REST APIs": "#00828F",
};

const techColor = (t) => langColors[t] || "#00828F";

const FILTERS = ["All", "Full-Stack", "Frontend"];

export default function Projects() {
  const [expanded, setExpanded] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const featured = filteredProjects.filter((p) => p.featured);
  const others = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 relative" style={{ backgroundColor: "var(--c-bg-alt)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <AnimatedSection className="text-center mb-10">
          <p className="text-[#00828F] font-mono text-sm uppercase tracking-widest mb-2">GitHub Portfolio</p>
          <h2 className="text-3xl sm:text-4xl font-black" style={{ color: "var(--c-text1)" }}>
            Featured <span className="shimmer-text">Projects</span>
          </h2>
          <div className="mt-4 shimmer-line h-0.5 w-24 mx-auto rounded-full" />
        </AnimatedSection>

        {/* Category Filter Tabs (inspired by reference portfolio) */}
        <div className="flex flex-wrap justify-center gap-3.5 mb-12">
          {FILTERS.map((filter) => {
            const count =
              filter === "All"
                ? projects.length
                : projects.filter((p) => p.category === filter).length;
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className="es-btn-beam cursor-pointer"
              >
                <span
                  className="es-btn-inner px-5 py-2 text-xs sm:text-sm font-semibold"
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
                  <span>{filter}</span>
                  <span
                    className="text-[11px] px-1.5 py-0.2 rounded-full font-mono"
                    style={
                      isActive
                        ? { backgroundColor: "rgba(7,21,21,0.22)", color: "#071515" }
                        : { backgroundColor: "rgba(0,130,143,0.15)", color: "#00828F" }
                    }
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured — large cards */}
        {featured.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featured.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setExpanded(p)}
                className="glow-card rounded-2xl border p-6 cursor-pointer flex flex-col"
                style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
              >
                <div className="flex items-start justify-between mb-3 gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full border border-[#E9B769]/35 text-[#E9B769] bg-[#E9B769]/10 font-mono">
                      <FaStar size={9} /> Featured
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full border border-[#00828F]/30 text-[#00828F] font-mono">
                      {p.category}
                    </span>
                  </div>
                  <FaGithub size={19} style={{ color: "var(--c-m40)" }} className="flex-shrink-0" />
                </div>

                <h3 className="text-lg font-bold mt-1" style={{ color: "var(--c-text1)" }}>{p.name}</h3>
                <p className="text-xs mb-3" style={{ color: "var(--c-m50)" }}>{p.tagline} · {p.period}</p>

                <p className="text-sm mb-4 leading-relaxed line-clamp-3" style={{ color: "var(--c-m60)" }}>
                  {p.description}
                </p>

                {/* Key Features preview */}
                {p.points && p.points.length > 0 && (
                  <div className="mb-4 space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#00828F]">
                      Key Features
                    </span>
                    {p.points.slice(0, 2).map((pt, idx) => (
                      <p key={idx} className="text-xs flex gap-1.5 line-clamp-1" style={{ color: "var(--c-text2)" }}>
                        <span className="text-[#E9B769] flex-shrink-0">▹</span>
                        <span className="truncate">{pt}</span>
                      </p>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tech.slice(0, 5).map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-full font-mono"
                      style={{ backgroundColor: `${techColor(t)}18`, color: techColor(t), border: `1px solid ${techColor(t)}35` }}>
                      {t}
                    </span>
                  ))}
                  {p.tech.length > 5 && (
                    <span className="text-xs px-2 py-0.5 rounded-full font-mono" style={{ color: "var(--c-m50)", backgroundColor: "var(--c-bg-alt)" }}>
                      +{p.tech.length - 5}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 mt-auto pt-3 border-t" style={{ borderColor: "var(--c-border-th)" }}>
                  <a href={p.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00828F] hover:underline">
                    <FaCode size={13} /> Code
                  </a>
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9B769] hover:underline">
                      <FaExternalLinkAlt size={11} /> Live Demo
                    </a>
                  )}
                  <span className="ml-auto text-[11px]" style={{ color: "var(--c-m40)" }}>
                    Click for details →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Other projects — grid */}
        {others.length > 0 && (
          <>
            <h3 className="text-sm font-semibold mb-5 uppercase tracking-widest flex items-center gap-2" style={{ color: "var(--c-m50)" }}>
              <span>{activeFilter === "All" ? "Other Projects" : `${activeFilter} Projects`}</span>
              <span className="text-xs px-2 py-0.5 rounded-full font-mono bg-[#00828F]/15 text-[#00828F]">
                {others.length}
              </span>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {others.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setExpanded(p)}
                  className="glow-card rounded-2xl border p-5 cursor-pointer flex flex-col"
                  style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] px-2 py-0.5 rounded-full border border-[#00828F]/30 text-[#00828F] font-mono">
                      {p.category}
                    </span>
                    <span className="text-xs" style={{ color: "var(--c-m40)" }}>{p.period}</span>
                  </div>
                  <h3 className="font-bold text-base mb-1" style={{ color: "var(--c-text1)" }}>{p.name}</h3>
                  <p className="text-xs mb-2" style={{ color: "var(--c-m50)" }}>{p.tagline}</p>
                  <p className="text-xs mb-4 line-clamp-2 leading-relaxed" style={{ color: "var(--c-m60)" }}>
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.tech.slice(0, 4).map((t) => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-full font-mono"
                        style={{ backgroundColor: `${techColor(t)}18`, color: techColor(t), border: `1px solid ${techColor(t)}30` }}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 mt-auto pt-2.5 border-t" style={{ borderColor: "var(--c-border-th)" }}>
                    <a href={p.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00828F] hover:underline">
                      <FaGithub size={13} /> Code
                    </a>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9B769] hover:underline">
                        <FaExternalLinkAlt size={11} /> Live Demo
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* View More on GitHub button */}
        <div className="mt-12 text-center">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="es-btn-beam cursor-pointer"
          >
            <span
              className="es-btn-inner px-7 py-3 font-semibold text-sm"
              style={{
                backgroundColor: "var(--c-card)",
                color: "var(--c-text1)",
              }}
            >
              <FaGithub size={16} className="text-[#E9B769]" />
              View More on GitHub
            </span>
          </a>
        </div>
      </div>

      {/* ── Project Detail Modal ── */}
      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setExpanded(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}>
            <motion.div initial={{ scale: 0.85, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl p-7 relative border"
              style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}>
              <button onClick={() => setExpanded(null)}
                className="absolute top-4 right-4 hover:text-[#00828F] transition-colors cursor-pointer"
                style={{ color: "var(--c-m40)" }}><FaTimes size={16} /></button>

              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2.5 py-0.5 rounded-full border border-[#00828F]/30 text-[#00828F] font-mono">
                  {expanded.role}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full border border-[#E9B769]/30 text-[#E9B769] font-mono">
                  {expanded.category}
                </span>
              </div>
              <h3 className="text-xl font-bold mt-3 mb-1" style={{ color: "var(--c-text1)" }}>{expanded.name}</h3>
              <p className="text-xs mb-4" style={{ color: "var(--c-m50)" }}>{expanded.tagline} · {expanded.period}</p>
              <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--c-m60)" }}>{expanded.description}</p>
              <ul className="space-y-1.5 mb-5">
                {expanded.points.map((pt, i) => (
                  <li key={i} className="flex gap-2 text-sm" style={{ color: "var(--c-m60)" }}>
                    <span className="text-[#00828F] mt-0.5 flex-shrink-0">▹</span> {pt}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {expanded.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-0.5 rounded-full font-mono"
                    style={{ backgroundColor: `${techColor(t)}18`, color: techColor(t), border: `1px solid ${techColor(t)}35` }}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={expanded.github} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00828F]/40 text-[#00828F] text-sm hover:bg-[#00828F]/10 transition-colors">
                  <FaGithub size={14} /> View Code
                </a>
                {expanded.demo && (
                  <a href={expanded.demo} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#00828F] to-[#E9B769] text-[#071515] font-bold text-sm hover:opacity-90 transition-opacity">
                    <FaExternalLinkAlt size={12} /> Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
