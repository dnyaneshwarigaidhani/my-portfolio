import { motion } from "framer-motion";
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaBookOpen } from "react-icons/fa";
import { education } from "../data/resumeData";
import AnimatedSection from "./AnimatedSection";

export default function Education() {
  return (
    <section id="education" className="py-24 relative" style={{ backgroundColor: "var(--c-bg-alt)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <AnimatedSection className="text-center mb-16">
          <p className="text-[#00828F] font-mono text-sm uppercase tracking-widest mb-2">Academic Journey</p>
          <h2 className="text-3xl sm:text-4xl font-black" style={{ color: "var(--c-text1)" }}>
            My <span className="shimmer-text">Education</span>
          </h2>
          <div className="mt-4 shimmer-line h-0.5 w-24 mx-auto rounded-full" />
          <p className="mt-4 text-sm max-w-xl mx-auto" style={{ color: "var(--c-m60)" }}>
            Building strong computer science foundations and pursuing continuous excellence
          </p>
        </AnimatedSection>

        <div className="relative">
          {/* Animated vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px hidden sm:block overflow-hidden"
            style={{ transformOrigin: "top", background: "linear-gradient(to bottom, rgba(0,130,143,0.6), rgba(233,183,105,0.3), transparent)" }}
          />

          <div className="space-y-10">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col sm:flex-row gap-6 ${i % 2 === 0 ? "sm:flex-row-reverse" : ""}`}
              >
                {/* Timeline dot — pulses */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], boxShadow: ["0 0 0 0 rgba(0,130,143,0.4)", "0 0 0 8px rgba(0,130,143,0)", "0 0 0 0 rgba(0,130,143,0)"] }}
                  transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.4 }}
                  className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 border-2 border-[#00828F] rounded-full items-center justify-center z-10"
                  style={{ backgroundColor: "var(--c-dot)" }}
                >
                  <FaGraduationCap className="text-[#00828F]" size={16} />
                </motion.div>

                <div className={`sm:w-[calc(50%-2.5rem)] ${i % 2 === 0 ? "sm:mr-auto sm:pr-6" : "sm:ml-auto sm:pl-6"}`}>
                  <div
                    className="glow-card rounded-2xl p-6 border"
                    style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-start gap-3">
                        <div className="sm:hidden w-8 h-8 bg-[#00828F]/15 rounded-full flex items-center justify-center flex-shrink-0">
                          <FaGraduationCap className="text-[#00828F]" size={14} />
                        </div>
                        <div>
                          <h3 className="font-bold text-base sm:text-lg leading-tight" style={{ color: "var(--c-text1)" }}>
                            {edu.institution}
                          </h3>
                          <div className="flex items-center gap-1 mt-1 text-xs" style={{ color: "var(--c-m50)" }}>
                            <FaMapMarkerAlt size={10} className="text-[#E9B769]" />
                            <span>{edu.location}</span>
                          </div>
                        </div>
                      </div>
                      {edu.status && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#00828F]/30 text-[#00828F] bg-[#00828F]/10 flex-shrink-0">
                          {edu.status}
                        </span>
                      )}
                    </div>

                    <p className="text-[#00828F] text-sm font-semibold mb-2">{edu.degree}</p>

                    {edu.description && (
                      <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--c-m60)" }}>
                        {edu.description}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2 items-center mb-4">
                      <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full"
                        style={{ color: "var(--c-m60)", backgroundColor: "var(--c-period)" }}>
                        <FaCalendarAlt size={10} />
                        {edu.period}
                      </span>
                      {edu.score && (
                        <span className="inline-flex items-center text-xs text-[#E9B769] bg-[#E9B769]/10 border border-[#E9B769]/25 px-2.5 py-1 rounded-full font-semibold count-glow">
                          {edu.score}
                        </span>
                      )}
                    </div>

                    {edu.subjects && edu.subjects.length > 0 && (
                      <div className="pt-3 border-t" style={{ borderColor: "var(--c-border-th)" }}>
                        <p className="text-[11px] font-mono uppercase tracking-wider mb-2 flex items-center gap-1.5" style={{ color: "var(--c-m40)" }}>
                          <FaBookOpen size={10} className="text-[#00828F]" /> Key Subjects
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {edu.subjects.map((subj) => (
                            <span
                              key={subj}
                              className="text-[11px] px-2.5 py-0.5 rounded-md border"
                              style={{
                                backgroundColor: "var(--c-card-dark)",
                                borderColor: "var(--c-border)",
                                color: "var(--c-text2)",
                              }}
                            >
                              {subj}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="hidden sm:block sm:w-[calc(50%-2.5rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
