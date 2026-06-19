import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    
    // Simulate loading progress
    const duration = 1800; // 1.8 seconds for progress bar
    const intervalTime = 30;
    const totalSteps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextProgress = Math.min(Math.floor((currentStep / totalSteps) * 100), 100);
      setProgress(nextProgress);

      if (nextProgress >= 100) {
        clearInterval(timer);
        setShowWelcome(true);
        // Complete the loader after showing "WELCOME" for a brief period
        setTimeout(() => {
          onComplete();
        }, 700);
      }
    }, intervalTime);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "unset";
    };
  }, [onComplete]);

  // Generate block characters for the loader bar (e.g., 20 blocks total)
  const totalBlocks = 20;
  const filledBlocks = Math.floor((progress / 100) * totalBlocks);
  const barText = "█".repeat(filledBlocks) + "░".repeat(totalBlocks - filledBlocks);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] bg-[#050816] flex flex-col items-center justify-center font-mono text-cyan-400 p-6 select-none"
    >
      {/* Scanline CRT overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-45" />

      <div className="w-full max-w-md p-8 border border-cyan-500/20 bg-black/40 rounded-xl relative overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.1)]">
        {/* Corner tech indicators */}
        <span className="absolute top-2 left-2 text-[10px] text-cyan-500/40">SYS.BOOT_v2.0.4</span>
        <span className="absolute top-2 right-2 text-[10px] text-cyan-500/40">LOC.0x87F3B</span>
        <span className="absolute bottom-2 left-2 text-[10px] text-cyan-500/40">SEC_LEVEL.MAX</span>
        <span className="absolute bottom-2 right-2 text-[10px] text-cyan-500/40">ONLINE</span>

        {/* Boot title */}
        <div className="mb-6">
          <p className="text-sm tracking-widest text-cyan-500/60 uppercase">System Initializing</p>
          <h2 className="text-xl font-bold tracking-wider mt-1 text-white flex items-center gap-2">
            BOOTING GOUTHAM OS
            <span className="w-2 h-4 bg-cyan-400 animate-pulse inline-block" />
          </h2>
        </div>

        {/* Progress Bar and text */}
        <div className="space-y-4">
          <div className="flex justify-between text-sm tracking-wider font-semibold text-cyan-300">
            <span>MEM_CHECK... OK</span>
            <span>{progress}%</span>
          </div>

          <div className="text-lg md:text-xl font-bold tracking-widest text-cyan-400 font-mono break-all leading-none bg-[#02040d] p-3 border border-cyan-500/10 rounded">
            {barText}
          </div>
        </div>

        {/* Welcome message */}
        <div className="h-10 mt-6 flex items-center justify-center">
          {showWelcome && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center font-bold tracking-[0.3em] text-white text-lg bg-cyan-500/10 border border-cyan-500/30 px-6 py-1 rounded shadow-[0_0_15px_rgba(6,182,212,0.2)] animate-pulse"
            >
              WELCOME
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;
