import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { projects } from "../../data/projects";
import type { Project } from "../../data/projects";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="min-h-screen py-24 px-8 bg-[#050816] text-white relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-white mb-16 font-mono tracking-wider">
          Featured Projects
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer group"
            >
              <Tilt
                glareEnable={true}
                glareMaxOpacity={0.15}
                glareColor="#22d3ee"
                glarePosition="all"
                glareBorderRadius="24px"
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={1000}
                transitionSpeed={1500}
                className="h-full"
              >
                <div className="h-full overflow-hidden rounded-3xl backdrop-blur-md bg-white/5 border border-cyan-500/20 group-hover:border-cyan-400/60 shadow-[0_0_20px_rgba(6,182,212,0.05)] hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition duration-500 flex flex-col">
                  <div className="overflow-hidden relative h-56">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-cyan-400 tracking-wide font-mono">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 mt-2 font-medium">
                        {project.subtitle}
                      </p>
                      <p className="text-gray-400 mt-4 text-sm leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-2 mt-5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-mono border border-cyan-500/15"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex justify-between items-center text-cyan-400 text-xs font-mono group-hover:text-cyan-300 transition">
                        <span>Details & Specs</span>
                        <span>→</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[11000] flex items-center justify-center p-4">
            {/* Dark glass backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Card Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="bg-[#0a0f24]/95 border border-cyan-500/30 rounded-3xl p-6 md:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto text-white relative shadow-[0_0_50px_rgba(6,182,212,0.3)] z-10 font-mono scrollbar-thin scrollbar-thumb-cyan-500/20"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-cyan-400 transition text-2xl font-bold p-2 cursor-pointer z-20"
              >
                ✕
              </button>

              <div className="space-y-6">
                <div>
                  <span className="text-cyan-400 text-xs tracking-widest uppercase">Featured Project</span>
                  <h2 className="text-3xl font-bold text-white tracking-wide mt-1">
                    {selectedProject.title}
                  </h2>
                  <p className="text-cyan-300/80 text-sm mt-1">{selectedProject.subtitle}</p>
                </div>

                <div className="rounded-2xl overflow-hidden border border-cyan-500/10">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-64 object-cover"
                  />
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-cyan-400 text-sm font-semibold tracking-wider border-b border-cyan-500/10 pb-2 mb-3">
                    PROJECT PROFILE
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed font-sans">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                {/* Architecture */}
                <div>
                  <h4 className="text-cyan-400 text-sm font-semibold tracking-wider border-b border-cyan-500/10 pb-2 mb-3">
                    SYSTEM ARCHITECTURE
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed font-sans">
                    {selectedProject.architecture}
                  </p>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-cyan-400 text-sm font-semibold tracking-wider border-b border-cyan-500/10 pb-2 mb-3">
                    CORE CAPABILITIES
                  </h4>
                  <ul className="list-none space-y-2 text-sm text-gray-300 font-sans">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i} className="flex gap-2 items-start">
                        <span className="text-cyan-400 mt-0.5 font-mono">▸</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges */}
                <div>
                  <h4 className="text-cyan-400 text-sm font-semibold tracking-wider border-b border-cyan-500/10 pb-2 mb-3">
                    TECHNOLOGY STACK
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs border border-cyan-500/15"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4 border-t border-cyan-500/10 font-sans">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 border border-cyan-400 text-cyan-400 rounded-xl text-sm font-semibold hover:bg-cyan-500/10 transition cursor-pointer flex items-center justify-center flex-1"
                  >
                    Source Code
                  </a>
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-cyan-500 text-black rounded-xl text-sm font-bold hover:bg-cyan-400 transition cursor-pointer flex items-center justify-center flex-1"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
