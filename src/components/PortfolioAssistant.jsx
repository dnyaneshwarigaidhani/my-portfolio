import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaRobot, FaTimes, FaPaperPlane } from "react-icons/fa";
import { personalInfo, experience, projects, skills, education, certifications } from "../data/resumeData";

const QUICK_PROMPTS = [
  "What are her top projects?",
  "Tell me about her internships",
  "What is her tech stack?",
  "Education & GATE 2026?",
  "How can I contact her?",
];

function generateReply(query) {
  const q = query.toLowerCase();

  if (q.includes("sensiq")) {
    const sensiq = projects.find((p) => p.name.toLowerCase().includes("sensiq"));
    return `**SensiQ – Inclusive E-Learning Platform** (${sensiq.period}) is Dnyaneshwari's flagship full-stack project for Deaf, Mute & Visually Impaired learners. It features Speech-to-Text, Text-to-Speech, voice navigation, and sign-language learning using ${sensiq.tech.join(", ")}.`;
  }

  if (q.includes("foodie") || q.includes("northeast") || q.includes("project")) {
    const featuredNames = projects.filter((p) => p.featured).map((p) => p.name).join(", ");
    return `Dnyaneshwari has built **${projects.length} projects** on GitHub! Her featured full-stack projects are: **${featuredNames}**. She also built UI clones & mini-apps including Portfolio Website, Netflix Clone, Amazon Clone, Spotify Clone, Pizza Hub, and Photo Studio.`;
  }

  if (q.includes("intern") || q.includes("experience") || q.includes("work") || q.includes("yuga") || q.includes("sumago")) {
    return experience
      .map((e) => `• **${e.role}** at *${e.company}* (${e.period}) — ${e.summary}`)
      .join("\n\n");
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("java") || q.includes("react")) {
    return `Her core stack spans:\n• **Languages:** ${skills["Programming Languages"].join(", ")}\n• **Frameworks:** ${skills["Frameworks & Libraries"].join(", ")}\n• **Databases:** ${skills.Databases.join(", ")}\n• **Tools:** ${skills["Tools & Platforms"].join(", ")}`;
  }

  if (q.includes("edu") || q.includes("cgpa") || q.includes("college") || q.includes("gate") || q.includes("degree")) {
    const be = education[0];
    return `She completed **${be.degree}** at **${be.institution}** (${be.period}) with **${be.score}**. She also appeared for **GATE 2026 (CS & IT)** to strengthen her core Computer Science fundamentals.`;
  }

  if (q.includes("cert") || q.includes("award") || q.includes("achieve")) {
    return `She holds **${certifications.length} verified credentials**, including internship certificates from Yuga Yatra Retail & Sumago Infotech, Deloitte & TATA Data Analytics simulations, TCS ION Interview Skills, Coursera WordPress, and GATE 2026.`;
  }

  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("resume") || q.includes("linkedin")) {
    return `You can reach ${personalInfo.name} at **${personalInfo.email}** (Location: ${personalInfo.location}), connect on LinkedIn/GitHub/Medium in the socials bar, or click **View Resume** in the navbar or hero to request her resume!`;
  }

  return `I can answer questions about **${personalInfo.name}**'s projects (like SensiQ, Foodie Hunter, NorthEastStore.in), internships, skills (${skills["Programming Languages"].slice(0, 4).join(", ")}, React, Node.js), education (8.41 CGPA, GATE 2026), certifications, or contact details!`;
}

export default function PortfolioAssistant({ onOpenResume }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: `Hi! I'm Dnyaneshwari's portfolio assistant. Ask me anything about her skills, projects, internships, or education!`,
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: trimmed },
      { sender: "bot", text: reply },
    ]);
    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[120]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-96 rounded-2xl border shadow-2xl overflow-hidden flex flex-col"
            style={{
              backgroundColor: "var(--c-card)",
              borderColor: "var(--c-border-h)",
              maxHeight: "72vh",
            }}
          >
            {/* Header */}
            <div
              className="px-4 py-3 border-b flex items-center justify-between"
              style={{ backgroundColor: "var(--c-card-dark)", borderColor: "var(--c-border)" }}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#00828F]/20 border border-[#00828F]/40 flex items-center justify-center text-[#00828F]">
                  <FaRobot size={15} />
                </div>
                <div>
                  <p className="text-xs font-bold" style={{ color: "var(--c-text1)" }}>
                    Portfolio Assistant
                  </p>
                  <p className="text-[10px] flex items-center gap-1" style={{ color: "var(--c-m50)" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                    Instant answers about Dnyaneshwari
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="cursor-pointer p-1 hover:text-[#00828F] transition-colors"
                style={{ color: "var(--c-m50)" }}
                aria-label="Close Assistant"
              >
                <FaTimes size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="p-4 space-y-3 overflow-y-auto flex-1 text-xs leading-relaxed">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className="max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line"
                    style={
                      m.sender === "user"
                        ? {
                            background: "linear-gradient(135deg, #00828F, #006670)",
                            color: "#ffffff",
                            borderBottomRightRadius: 4,
                          }
                        : {
                            backgroundColor: "var(--c-card-dark)",
                            border: "1px solid var(--c-border)",
                            color: "var(--c-text2)",
                            borderBottomLeftRadius: 4,
                          }
                    }
                  >
                    {m.text.split("**").map((part, i) =>
                      i % 2 === 1 ? (
                        <strong key={i} style={{ color: m.sender === "user" ? "#fff" : "#E9B769" }}>
                          {part}
                        </strong>
                      ) : (
                        part
                      )
                    )}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick question chips */}
            <div
              className="px-3 py-2 border-t flex flex-wrap gap-1.5"
              style={{ borderColor: "var(--c-border-th)", backgroundColor: "var(--c-card-dark)" }}
            >
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="cursor-pointer text-[11px] px-2.5 py-1 rounded-full border transition-colors hover:border-[#00828F]"
                  style={{
                    borderColor: "var(--c-border)",
                    backgroundColor: "var(--c-card)",
                    color: "var(--c-text2)",
                  }}
                >
                  {prompt}
                </button>
              ))}
              {onOpenResume && (
                <button
                  onClick={() => {
                    setOpen(false);
                    onOpenResume();
                  }}
                  className="cursor-pointer text-[11px] px-2.5 py-1 rounded-full border border-[#E9B769]/40 text-[#E9B769] bg-[#E9B769]/10"
                >
                  Request Resume
                </button>
              )}
            </div>

            {/* Input bar */}
            <form
              onSubmit={handleSubmit}
              className="p-2.5 border-t flex items-center gap-2"
              style={{ borderColor: "var(--c-border)", backgroundColor: "var(--c-card)" }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, SensiQ, GATE..."
                className="flex-1 rounded-xl px-3 py-2 text-xs outline-none border focus:border-[#00828F]"
                style={{
                  backgroundColor: "var(--c-input)",
                  borderColor: "var(--c-border)",
                  color: "var(--c-text1)",
                }}
              />
              <button
                type="submit"
                className="cursor-pointer w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-r from-[#00828F] to-[#E9B769] text-[#071515]"
                aria-label="Send question"
              >
                <FaPaperPlane size={12} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="es-btn-beam cursor-pointer"
        aria-label="Toggle Portfolio Assistant"
      >
        <span
          className="es-btn-inner px-4 py-2.5 text-xs sm:text-sm font-semibold shadow-lg"
          style={{
            backgroundColor: "var(--c-card)",
            color: "var(--c-text1)",
          }}
        >
          <FaRobot size={16} className="text-[#E9B769]" />
          <span>{open ? "Close AI" : "Ask Assistant"}</span>
        </span>
      </button>
    </div>
  );
}
