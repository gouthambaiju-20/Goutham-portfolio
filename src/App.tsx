import { useState } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import GridBackground from "./components/Background/GridBackground";
import MouseGlow from "./components/MouseGlow/MouseGlow";
import Loader from "./components/Loader/Loader";
import CustomCursor from "./components/CustomCursor/CustomCursor";
import Footer from "./components/Footer/Footer";
import { useLenis } from "./hooks/useLenis";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  useLenis();
  const { scrollYProgress } = useScroll();

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <CustomCursor />

      <motion.div
        className="fixed top-0 left-0 h-1 bg-cyan-400 z-[100]"
        style={{
          scaleX: scrollYProgress,
          transformOrigin: "left",
        }}
      />

      <GridBackground />
      <MouseGlow />

      <Navbar />

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Footer />
    </>
  );
}

export default App;
