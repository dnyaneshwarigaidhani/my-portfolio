import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaMedium, FaCopy, FaCheck } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { personalInfo } from "../data/resumeData";

const socials = [
  { icon: FaGithub,   href: personalInfo.github,           title: "GitHub" },
  { icon: FaLinkedin, href: personalInfo.linkedin,         title: "LinkedIn" },
  { icon: FaXTwitter, href: personalInfo.twitter,          title: "X / Twitter" },
  { icon: FaMedium,   href: personalInfo.medium,           title: "Medium" },
  { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, title: "Email" },
];

const quickLinks = [
  { label: "About",          to: "about" },
  { label: "Education",      to: "education" },
  { label: "Experience",     to: "experience" },
  { label: "Projects",       to: "projects" },
  { label: "Skills",         to: "skills" },
  { label: "Certifications", to: "certifications" },
  { label: "Contact",        to: "contact" },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="py-12 border-t" style={{ backgroundColor: "var(--c-bg-alt)", borderColor: "var(--c-border)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 3-Column Footer Grid (inspired by reference portfolio) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-8 border-b" style={{ borderColor: "var(--c-border-th)" }}>
          {/* Column 1: Brand & tagline */}
          <div>
            <h3 className="text-lg font-black mb-2">
              <span style={{ color: "#00828F" }}>Dnyaneshwari </span>
              <span style={{ color: "#E9B769" }}>Gaidhani</span>
            </h3>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--c-m60)" }}>
              {personalInfo.tagline}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#00828F] mb-3">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    smooth={true}
                    duration={500}
                    offset={-64}
                    className="text-sm cursor-pointer transition-colors hover:text-[#00828F]"
                    style={{ color: "var(--c-m60)" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect + Copy Email */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#00828F] mb-3">
              Connect
            </h4>
            <div className="flex items-center gap-3 mb-4">
              {socials.map((s) => (
                <motion.a
                  key={s.title}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.title}
                  whileHover={{ scale: 1.12, y: -3, opacity: 1 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  className="social-icon-btn w-10 h-10"
                >
                  {s.icon && React.createElement(s.icon, { size: 17 })}
                </motion.a>
              ))}
            </div>
            <button
              onClick={handleCopy}
              className="es-btn-beam cursor-pointer"
            >
              <span
                className="es-btn-inner px-4 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: "var(--c-card)",
                  color: copied ? "#4ade80" : "var(--c-text2)",
                }}
              >
                {copied ? <FaCheck size={11} /> : <FaCopy size={11} className="text-[#E9B769]" />}
                {copied ? "Email Copied!" : "Copy Email"}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm flex items-center gap-1.5" style={{ color: "var(--c-m50)" }}>
            Made with{" "}
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
              className="inline-block"
            >
              <FaHeart className="text-red-500" size={13} />
            </motion.span>{" "}
            by <span className="font-semibold" style={{ color: "var(--c-text1)" }}>{personalInfo.name}</span>
          </p>

          <p className="text-xs" style={{ color: "var(--c-m30)" }}>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
