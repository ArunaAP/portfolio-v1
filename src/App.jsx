import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Noise from "./components/Noise";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative font-sans">
      {/* Noise overlay (fixed so it stays while scrolling) */}
      <div className="fixed inset-0 z-1 opacity-100 pointer-events-none">
        <Noise
          patternSize={250}
          patternScaleX={1}
          patternScaleY={1}
          patternRefreshInterval={2}
          patternAlpha={20}
        />
      </div>

      {/* Main content */}
      <div className="relative z-0">
        <Hero />
        <About />
        <Work />
        <Skills />
        <Projects />
        <Footer />
      </div>
    </div>
  );
}
