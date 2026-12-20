import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import SplashScreen from "./components/SplashScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import ResumeModal from "./components/ResumeModal";
import PortfolioAssistant from "./components/PortfolioAssistant";
import SectionDots from "./components/SectionDots";

function PortfolioApp() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [splashDone, setSplashDone] = useState(
    () => sessionStorage.getItem("dg-splash") === "done"
  );

  const handleSplashComplete = () => {
    sessionStorage.setItem("dg-splash", "done");
    setSplashDone(true);
  };

  return (
    <>
      {!splashDone && <SplashScreen onComplete={handleSplashComplete} />}

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      <div className="theme-dark min-h-screen bg-[var(--c-bg)] text-[var(--c-text1)]">
        <CursorGlow />
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <SectionDots />
        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <About />
          <Education />
          <Experience />
          <Projects />
          <Skills />
          <Certifications />
          <Contact onOpenResume={() => setResumeOpen(true)} />
        </main>
        <Footer />
        <PortfolioAssistant onOpenResume={() => setResumeOpen(true)} />
      </div>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}

export default App;
