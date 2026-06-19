import { motion } from "framer-motion";

const skills = [
  "React",
  "TypeScript",
  "Tailwind",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "Git",
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-[#050816] text-white">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-4xl font-bold text-center mb-16">
          Skills
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="
                backdrop-blur-md
                bg-white/5
                border
                border-cyan-500/20
                rounded-2xl
                p-8
                text-center
                shadow-lg
                hover:border-cyan-400
                hover:shadow-cyan-500/20
                transition
              "
            >
              <h3 className="text-xl text-cyan-400">
                {skill}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
