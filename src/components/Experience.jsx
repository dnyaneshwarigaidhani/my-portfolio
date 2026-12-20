import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaCheckCircle } from "react-icons/fa";
import { experience } from "../data/resumeData";
import AnimatedSection from "./AnimatedSection";

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <AnimatedSection className="text-center mb-16">
          <p className="text-[#00828F] font-mono text-sm uppercase tracking-widest mb-2">Professional Journey</p>
          <h2 className="text-3xl sm:text-4xl font-black" style={{ color: "var(--c-text1)" }}>
            Work <span className="shimmer-text">Experience</span>
          </h2>
          <div className="mt-4 shimmer-line h-0.5 w-24 mx-auto rounded-full" />
          <p className="mt-4 text-sm max-w-xl mx-auto" style={{ color: "var(--c-m60)" }}>
            Building impactful full-stack solutions and gaining real-world industry experience
          </p>
        </AnimatedSection>

        <div className="relative">
          {/* Animated timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            style={{ transformOrigin: "top", position: "absolute", left: "1.5rem", top: 0, bottom: 0, width: 1 }}
          >
            <div className="w-full h-full bg-gradient-to-b from-[#00828F]/70 via-[#E9B769]/30 to-transparent" />
          </motion.div>

          <div className="space-y-10">
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-14 sm:pl-16"
              >
                {/* Pulsing dot */}
                <motion.div
                  animate={{ scale: [1, 1.25, 1], boxShadow: ["0 0 0 0 rgba(0,130,143,0.5)", "0 0 0 10px rgba(0,130,143,0)", "0 0 0 0 rgba(0,130,143,0)"] }}
                  transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.5 }}
                  className="absolute left-3 top-6 w-7 h-7 border-2 border-[#00828F] rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "var(--c-dot)" }}
                >
                  <FaBriefcase className="text-[#00828F]" size={12} />
                </motion.div>

                <div
                  className="glow-card rounded-2xl p-6 sm:p-7 border"
                  style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-bold text-lg sm:text-xl" style={{ color: "var(--c-text1)" }}>{exp.role}</h3>
                      <p className="text-[#E9B769] font-semibold text-sm mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-1.5">
                      <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-medium"
                        style={{ color: "var(--c-text2)", backgroundColor: "var(--c-period)" }}>
                        <FaCalendarAlt size={10} className="text-[#00828F]" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs" style={{ color: "var(--c-m40)" }}>
                        <FaMapMarkerAlt size={10} className="text-[#E9B769]" />
                        {exp.type} · {exp.location}
                      </span>
                    </div>
                  </div>

                  {exp.summary && (
                    <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--c-m60)" }}>
                      {exp.summary}
                    </p>
                  )}

                  <div className="mb-5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#00828F] mb-2.5 flex items-center gap-1.5">
                      <FaCheckCircle size={11} /> Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {exp.points.map((point, j) => (
                        <motion.li
                          key={j}
                          initial={{ opacity: 0, x: -16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.15 + j * 0.08 }}
                          className="flex gap-3 text-sm leading-relaxed"
                          style={{ color: "var(--c-text2)" }}
                        >
                          <span className="text-[#00828F] mt-1 flex-shrink-0">▸</span>
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-mono uppercase tracking-wider mb-2" style={{ color: "var(--c-m40)" }}>
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t, j) => (
                        <span
                          key={j}
                          className="skill-tag text-xs text-[#00828F] border border-[#00828F]/25 px-3 py-1 rounded-full font-medium bg-[#00828F]/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
