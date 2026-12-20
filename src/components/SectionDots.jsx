import { useState, useEffect } from "react";
import { scroller } from "react-scroll";

const SECTIONS = [
  { id: "hero",           label: "Home" },
  { id: "about",          label: "About" },
  { id: "education",      label: "Education" },
  { id: "experience",     label: "Experience" },
  { id: "projects",       label: "Projects" },
  { id: "skills",         label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "contact",        label: "Contact" },
];

export default function SectionDots() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;

      // If near the bottom of the page, highlight the last section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActive(SECTIONS[SECTIONS.length - 1].id);
        return;
      }

      let current = SECTIONS[0].id;
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollPos) {
          current = sec.id;
        }
      }
      setActive(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    scroller.scrollTo(id, {
      smooth: true,
      duration: 500,
      offset: id === "hero" ? 0 : -64,
    });
  };

  return (
    <div
      className="fixed right-4 sm:right-7 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center"
      aria-label="Section navigation"
    >
      <div className="relative flex flex-col items-center gap-4 py-1">
        {/* Vertical connecting line behind dots */}
        <div
          className="absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-px -z-10 pointer-events-none"
          style={{ backgroundColor: "rgba(203, 223, 217, 0.18)" }}
        />

        {SECTIONS.map((sec) => {
          const isActive = active === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              aria-label={`Scroll to ${sec.label}`}
              aria-current={isActive ? "true" : undefined}
              className="group relative flex items-center justify-center cursor-pointer focus:outline-none"
            >
              {/* Dot */}
              <span
                className={`block w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                  isActive ? "scale-110" : "group-hover:scale-110"
                }`}
                style={
                  isActive
                    ? {
                        background: "linear-gradient(135deg, #00828F 0%, #E9B769 100%)",
                        borderColor: "#00828F",
                        boxShadow:
                          "0 0 12px rgba(0, 130, 143, 0.85), 0 0 22px rgba(233, 183, 105, 0.45)",
                      }
                    : {
                        backgroundColor: "var(--c-bg)",
                        borderColor: "rgba(203, 223, 217, 0.4)",
                      }
                }
              />

              {/* Hover tooltip on the left */}
              <span
                className="pointer-events-none absolute right-6 px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap border opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg"
                style={{
                  backgroundColor: "var(--c-card)",
                  borderColor: isActive ? "#00828F" : "var(--c-border)",
                  color: isActive ? "#E9B769" : "var(--c-text1)",
                }}
              >
                {sec.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
