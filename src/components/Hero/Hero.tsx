import { useEffect, useState, useRef } from "react";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope, FaYoutube, FaInstagram } from "react-icons/fa";
import { motion, useInView } from "framer-motion";

const AnimatedCounter = ({ value, duration = 1.5 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMilliseconds = duration * 1000;
    const startTime = performance.now();

    const updateCount = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      if (elapsed >= totalMilliseconds) {
        setCount(end);
        return;
      }
      const progress = elapsed / totalMilliseconds;
      const easeProgress = progress * (2 - progress); // easeOutQuad
      setCount(Math.floor(easeProgress * end));
      requestAnimationFrame(updateCount);
    };

    requestAnimationFrame(updateCount);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
};


const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center px-10 bg-[#050816] text-white">
      <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-cyan-400 text-lg mb-4">
            Hello, I'm
          </p>
          <h1 className="text-6xl md:text-8xl font-bold">
            GOUTHAM
            <br />
            <span className="text-cyan-400">
              BAIJU
            </span>
          </h1>
          <div className="text-2xl mt-6 h-12">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "MERN Developer",
                2000,
                "React Developer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>
          <p className="text-gray-400 max-w-lg mt-6">
            MCA graduate passionate about building scalable web applications using MERN stack technologies.
          </p>
          <div className="flex gap-4 mt-8">
            <button className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition cursor-pointer">
              View Projects
            </button>
            <button className="px-6 py-3 rounded-xl border border-cyan-500 cursor-pointer">
              Resume
            </button>
          </div>
          
          <div className="flex gap-6 mt-8 text-2xl">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">
              <FaLinkedin />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">
              <FaYoutube />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">
              <FaInstagram />
            </a>
            <a href="mailto:goutham@example.com" className="hover:text-cyan-400 transition">
              <FaEnvelope />
            </a>
          </div>

          {/* Animated Counters Section */}
          <div className="flex gap-10 mt-12 border-t border-cyan-500/10 pt-6">
            <div>
              <h3 className="text-3xl font-bold text-cyan-400">
                <AnimatedCounter value={3} />+
              </h3>
              <p className="text-gray-400 text-sm mt-1">Projects Completed</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-cyan-400">
                <AnimatedCounter value={10} />+
              </h3>
              <p className="text-gray-400 text-sm mt-1">Technologies</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-cyan-400">
                <AnimatedCounter value={4} />+
              </h3>
              <p className="text-gray-400 text-sm mt-1">Years Learning</p>
            </div>
          </div>
        </motion.div>
        
        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="hidden lg:flex justify-center relative"
        >
          <img
            src="/hero-image.png"
            alt="hero"
            className="w-[550px]"
          />

          {/* Floating Tech Stack Cards */}
          {/* Card 1: React */}
          <motion.div
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
              ease: "easeInOut",
            }}
            className="absolute top-12 left-6 bg-[#0a0f24]/80 backdrop-blur-md border border-cyan-500/30 px-4 py-2 rounded-xl text-white font-mono text-sm tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.35)] transition duration-300 flex items-center gap-2 cursor-pointer select-none"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            React
          </motion.div>

          {/* Card 2: Node.js */}
          <motion.div
            animate={{
              y: [0, 15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3.5,
              ease: "easeInOut",
            }}
            className="absolute top-24 right-4 bg-[#0a0f24]/80 backdrop-blur-md border border-cyan-500/30 px-4 py-2 rounded-xl text-white font-mono text-sm tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.35)] transition duration-300 flex items-center gap-2 cursor-pointer select-none"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#4ade80] animate-pulse" />
            Node.js
          </motion.div>

          {/* Card 3: MongoDB */}
          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute bottom-20 left-4 bg-[#0a0f24]/80 backdrop-blur-md border border-cyan-500/30 px-4 py-2 rounded-xl text-white font-mono text-sm tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.35)] transition duration-300 flex items-center gap-2 cursor-pointer select-none"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            MongoDB
          </motion.div>

          {/* Card 4: TypeScript */}
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2.8,
              ease: "easeInOut",
              delay: 0.2,
            }}
            className="absolute bottom-16 right-10 bg-[#0a0f24]/80 backdrop-blur-md border border-cyan-500/30 px-4 py-2 rounded-xl text-white font-mono text-sm tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.35)] transition duration-300 flex items-center gap-2 cursor-pointer select-none"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse" />
            TypeScript
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cyan-400"
      >
        ↓ Scroll
      </motion.div>
    </section>
  );
};

export default Hero;
