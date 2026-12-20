import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaMedium,
  FaCopy,
  FaCheck,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { personalInfo } from "../data/resumeData";

const contactItems = [
  { icon: FaEnvelope,     label: "Email",    value: personalInfo.email,                  href: `mailto:${personalInfo.email}`, accent: "#00828F", copyable: true },
  { icon: FaPhone,        label: "Phone",    value: personalInfo.phoneDisplay,           href: `tel:${personalInfo.phone}`,    accent: "#00828F" },
  { icon: FaLinkedin,     label: "LinkedIn", value: "linkedin.com/in/dnyaneshwari-gaidhani", href: personalInfo.linkedin,    accent: "#00828F" },
  { icon: FaGithub,       label: "GitHub",   value: "github.com/dnyaneshwarigaidhani",  href: personalInfo.github,          accent: "#00828F" },
  { icon: FaXTwitter,     label: "Twitter",  value: "x.com/DnyaneshwariG",               href: personalInfo.twitter,         accent: "#00828F" },
  { icon: FaMedium,       label: "Medium",   value: "medium.com/@dgaidhani1335",         href: personalInfo.medium,          accent: "#00828F" },
  { icon: FaMapMarkerAlt, label: "Location", value: personalInfo.location,               href: null,                         accent: "#E9B769" },
];

const socialLinks = [
  { icon: FaGithub,   href: personalInfo.github,           title: "GitHub" },
  { icon: FaLinkedin, href: personalInfo.linkedin,         title: "LinkedIn" },
  { icon: FaXTwitter, href: personalInfo.twitter,          title: "Twitter" },
  { icon: FaMedium,   href: personalInfo.medium,           title: "Medium" },
  { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, title: "Email" },
];

export default function Contact({ onOpenResume }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Hi Dnyaneshwari,\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest border border-[#00828F]/35 bg-[#00828F]/10 text-[#00828F] mb-4">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Ready to Collaborate
          </span>
          <h2 className="text-3xl sm:text-4xl font-black" style={{ color: "var(--c-text1)" }}>
            Let&apos;s Build Something <span className="shimmer-text">Amazing</span>
          </h2>
          <div className="mt-4 shimmer-line h-0.5 w-24 mx-auto rounded-full" />
          <p className="mt-5 max-w-xl mx-auto text-sm leading-relaxed" style={{ color: "var(--c-m60)" }}>
            Have an exciting project in mind, a full-stack role, or just want to discuss technology?{" "}
            <span className="text-[#E9B769] font-semibold">I&apos;d love to hear from you!</span>
          </p>

          {/* Social quick-links */}
          <div className="flex justify-center gap-3.5 mt-6">
            {socialLinks.map((s) => (
              <motion.a
                key={s.title}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                title={s.title}
                whileHover={{ scale: 1.12, y: -3, opacity: 1 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="social-icon-btn w-11 h-11"
              >
                {s.icon && React.createElement(s.icon, { size: 19 })}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Left: Ready to Connect + Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Status header card */}
            <div
              className="glow-card rounded-2xl p-5 border flex flex-wrap items-center justify-between gap-4"
              style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
            >
              <div className="flex items-center gap-3">
                <div className="logo-beam-wrapper flex-shrink-0" style={{ width: 44, height: 44 }}>
                  <div className="logo-beam-layer" />
                  <div className="logo-beam-inner" style={{ width: 40, height: 40, background: "var(--c-bg)" }}>
                    <img
                      src="/dg-logo.png"
                      alt="DG Logo"
                      style={{ width: 40, height: 40, objectFit: "contain", borderRadius: 14, padding: 2 }}
                    />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-base" style={{ color: "var(--c-text1)" }}>Ready to Connect?</h3>
                  <p className="text-xs flex items-center gap-1.5" style={{ color: "var(--c-m50)" }}>
                    <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                    Usually responds within 24 hours
                  </p>
                </div>
              </div>
              {onOpenResume && (
                <button
                  onClick={onOpenResume}
                  className="es-btn-beam cursor-pointer"
                >
                  <span
                    className="es-btn-inner px-4 py-2 text-xs font-semibold text-[#E9B769]"
                    style={{ backgroundColor: "var(--c-card-dark)" }}
                  >
                    <FaDownload size={11} />
                    Download Resume
                  </span>
                </button>
              )}
            </div>

            {/* Contact cards */}
            <div className="space-y-3">
              {contactItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="glow-card flex items-center gap-4 rounded-xl p-4 border group"
                  style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}
                >
                  <div className="w-10 h-10 bg-[#00828F]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    {item.icon && React.createElement(item.icon, { style: { color: item.accent }, size: 17 })}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs" style={{ color: "var(--c-m50)" }}>{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="text-sm font-medium hover:text-[#00828F] transition-colors break-all"
                        style={{ color: "var(--c-text1)" }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium" style={{ color: "var(--c-text1)" }}>{item.value}</p>
                    )}
                  </div>
                  {item.copyable ? (
                    <button
                      onClick={handleCopyEmail}
                      className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors"
                      style={{
                        borderColor: copiedEmail ? "#4ade80" : "rgba(0,130,143,0.35)",
                        color: copiedEmail ? "#4ade80" : "#00828F",
                        backgroundColor: copiedEmail ? "rgba(74,222,128,0.1)" : "rgba(0,130,143,0.08)",
                      }}
                    >
                      {copiedEmail ? <FaCheck size={10} /> : <FaCopy size={10} />}
                      {copiedEmail ? "Copied" : "Copy"}
                    </button>
                  ) : item.href ? (
                    <FaArrowRight size={12} className="text-[#00828F] opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0" />
                  ) : null}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glow-card rounded-2xl p-7 border" style={{ backgroundColor: "var(--c-card)", borderColor: "var(--c-border)" }}>
              <h3 className="font-bold text-lg mb-1" style={{ color: "var(--c-text1)" }}>Drop me a line!</h3>
              <p className="text-xs mb-6" style={{ color: "var(--c-m50)" }}>
                Fill out the form below to compose an email directly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs mb-1.5 block" style={{ color: "var(--c-m60)" }}>Name</label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-gradient-border w-full rounded-xl px-4 py-3 text-sm"
                      style={{ backgroundColor: "var(--c-input)", color: "var(--c-text1)" }}
                    />
                  </div>
                  <div>
                    <label className="text-xs mb-1.5 block" style={{ color: "var(--c-m60)" }}>Email</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input-gradient-border w-full rounded-xl px-4 py-3 text-sm"
                      style={{ backgroundColor: "var(--c-input)", color: "var(--c-text1)" }}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs mb-1.5 block" style={{ color: "var(--c-m60)" }}>Subject</label>
                  <input
                    type="text"
                    placeholder="Project / Opportunity / Hello"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="input-gradient-border w-full rounded-xl px-4 py-3 text-sm"
                    style={{ backgroundColor: "var(--c-input)", color: "var(--c-text1)" }}
                  />
                </div>
                <div>
                  <label className="text-xs mb-1.5 block" style={{ color: "var(--c-m60)" }}>Message</label>
                  <textarea
                    rows={5}
                    placeholder="Your message..."
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="input-gradient-border w-full rounded-xl px-4 py-3 text-sm resize-none"
                    style={{ backgroundColor: "var(--c-input)", color: "var(--c-text1)" }}
                  />
                </div>
                <button
                  type="submit"
                  className="es-btn-beam w-full cursor-pointer"
                >
                  <span className="es-btn-inner px-6 py-3 bg-gradient-to-r from-[#00828F] to-[#E9B769] text-[#071515] font-bold">
                    <FaPaperPlane size={14} />
                    Send Message
                  </span>
                </button>
                {sent && (
                  <p className="text-xs text-center text-green-400 font-medium pt-1">
                    ✓ Opening your email client with your message pre-filled!
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
