import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaAward, FaExpand, FaTrophy, FaCertificate, FaCheckCircle } from "react-icons/fa";
import { certifications } from "../data/resumeData";
import AnimatedSection from "./AnimatedSection";

const categoryMeta = {
  internship:  { label: "Internship Certificates", Icon: FaCertificate, color: "#00828F" },
  online:      { label: "Online Certifications",   Icon: FaAward,       color: "#E9B769" },
  achievement: { label: "Exams & Achievements",    Icon: FaTrophy,      color: "#00828F" },
};

/* ── Image card (internship) ─────────────────────────── */
function ImageCard({ cert, onClick }) {
  const { color } = categoryMeta[cert.category] || { color: "#00828F" };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={() => onClick(cert)}
      className="glow-card rounded-2xl border overflow-hidden cursor-pointer group flex flex-col"
      style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
    >
      <div className="relative h-52 overflow-hidden" style={{ backgroundColor: `${color}08` }}>
        <img
          src={cert.image}
          alt={cert.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {cert.verified && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border backdrop-blur-md"
            style={{ backgroundColor: "rgba(7,21,21,0.78)", borderColor: "rgba(74,222,128,0.4)", color: "#4ade80" }}>
            <FaCheckCircle size={10} /> Verified
          </div>
        )}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="flex items-center gap-2 text-white text-sm font-semibold bg-black/50 px-4 py-2 rounded-full">
            <FaExpand size={13} /> View Full Certificate
          </div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-bold text-base mb-0.5" style={{ color: "var(--c-text1)" }}>{cert.title}</h3>
        <p className="text-xs font-semibold mb-2" style={{ color }}>{cert.issuer}</p>
        {cert.description && (
          <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--c-m60)" }}>
            {cert.description}
          </p>
        )}
        {cert.skills && cert.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {cert.skills.map((s) => (
              <span
                key={s}
                className="text-[11px] px-2 py-0.5 rounded-md border"
                style={{
                  backgroundColor: "var(--c-card-dark)",
                  borderColor: "var(--c-border)",
                  color: "var(--c-text2)",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between flex-wrap gap-2 mt-auto pt-3 border-t" style={{ borderColor: "var(--c-border-th)" }}>
          <span
            className="text-xs px-2.5 py-0.5 rounded-full border"
            style={{ borderColor: `${color}30`, color: "var(--c-m60)", backgroundColor: `${color}08` }}
          >
            {cert.date}
          </span>
          {cert.id && <span className="text-xs font-mono" style={{ color: "var(--c-m40)" }}>{cert.id}</span>}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Badge card (online / achievement) ──────────────── */
function BadgeCard({ cert, IconComp, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glow-card rounded-2xl border p-5 relative flex flex-col"
      style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${color}15` }}
        >
          {React.createElement(IconComp, { size: 16, style: { color } })}
        </div>
        {cert.verified && (
          <span
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border"
            style={{ backgroundColor: "rgba(74,222,128,0.08)", borderColor: "rgba(74,222,128,0.3)", color: "#4ade80" }}
          >
            <FaCheckCircle size={9} /> Verified
          </span>
        )}
      </div>

      <h3 className="font-bold text-sm sm:text-base mb-1 leading-snug" style={{ color: "var(--c-text1)" }}>
        {cert.title}
      </h3>
      <p className="text-xs font-semibold mb-2" style={{ color }}>{cert.issuer}</p>

      {cert.description && (
        <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--c-m60)" }}>
          {cert.description}
        </p>
      )}

      {cert.skills && cert.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {cert.skills.map((s) => (
            <span
              key={s}
              className="text-[11px] px-2 py-0.5 rounded-md border"
              style={{
                backgroundColor: "var(--c-card-dark)",
                borderColor: "var(--c-border)",
                color: "var(--c-text2)",
              }}
            >
              {s}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between gap-2 mt-auto pt-2.5 border-t" style={{ borderColor: "var(--c-border-th)" }}>
        <span
          className="text-xs px-2.5 py-0.5 rounded-full border"
          style={{ borderColor: `${color}30`, color: "var(--c-m50)", backgroundColor: `${color}08` }}
        >
          {cert.date}
        </span>
        {cert.note && (
          <span className="text-[11px] font-semibold text-[#E9B769] truncate">{cert.note}</span>
        )}
      </div>
    </motion.div>
  );
}

/* ── Section block ───────────────────────────────────── */
function CategoryBlock({ categoryKey, items, onImageClick }) {
  const { label, Icon: IconComp, color } = categoryMeta[categoryKey];
  if (!items.length) return null;

  return (
    <div className="mb-12 last:mb-0">
      {/* Section label row */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}18` }}
        >
          {React.createElement(IconComp, { size: 16, style: { color } })}
        </div>
        <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: "var(--c-m60)" }}>
          {label}
        </h3>
        <div className="flex-1 h-px" style={{ backgroundColor: "var(--c-border)" }} />
        <span
          className="text-xs px-2.5 py-0.5 rounded-full font-mono"
          style={{ backgroundColor: `${color}18`, color }}
        >
          {items.length}
        </span>
      </div>

      {categoryKey === "internship" ? (
        <div className="grid sm:grid-cols-2 gap-6">
          {items.map((cert, i) => (
            <ImageCard key={i} cert={cert} onClick={onImageClick} />
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((cert, i) => (
            <BadgeCard key={i} cert={cert} IconComp={IconComp} color={color} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Main component ──────────────────────────────────── */
export default function Certifications() {
  const [lightbox, setLightbox] = useState(null);

  const internship  = certifications.filter((c) => c.category === "internship");
  const online      = certifications.filter((c) => c.category === "online");
  const achievement = certifications.filter((c) => c.category === "achievement");

  return (
    <section id="certifications" className="py-24" style={{ backgroundColor: "var(--c-bg)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <AnimatedSection className="text-center mb-14">
          <p className="text-[#00828F] font-mono text-sm uppercase tracking-widest mb-2">Verified Credentials</p>
          <h2 className="text-3xl sm:text-4xl font-black" style={{ color: "var(--c-text1)" }}>
            Certifications & <span className="shimmer-text">Awards</span>
          </h2>
          <div className="mt-4 shimmer-line h-0.5 w-24 mx-auto rounded-full" />
          <p className="mt-3 text-sm" style={{ color: "var(--c-m50)" }}>
            {certifications.length} verified certifications &amp; academic achievements
          </p>
        </AnimatedSection>

        <CategoryBlock categoryKey="internship"  items={internship}  onImageClick={setLightbox} />
        <CategoryBlock categoryKey="online"      items={online}      onImageClick={setLightbox} />
        <CategoryBlock categoryKey="achievement" items={achievement} onImageClick={setLightbox} />
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[300] flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.92)", backdropFilter: "blur(16px)" }}
          >
            <motion.div
              initial={{ scale: 0.8, y: 24 }} animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full"
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-11 right-0 w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-all cursor-pointer"
              >
                <FaTimes size={15} />
              </button>
              <img src={lightbox.image} alt={lightbox.title}
                className="w-full rounded-2xl shadow-2xl border border-white/10" />
              <div className="text-center mt-5">
                <p className="font-bold text-white text-lg">{lightbox.title}</p>
                <p className="text-[#00828F] text-sm mt-1">{lightbox.issuer}</p>
                <p className="text-white/50 text-xs mt-0.5">{lightbox.date}</p>
                {lightbox.id && <p className="text-white/40 text-xs mt-0.5">{lightbox.id}</p>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
