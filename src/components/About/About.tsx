import { motion } from "framer-motion";
import { timeline } from "../../data/timeline";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen py-24 px-8"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-white">
            About Me
          </h2>
          <p className="text-gray-400 mt-8 max-w-3xl mx-auto text-lg">
            MCA graduate passionate about building scalable web applications with React, Node.js, Express and MongoDB.
          </p>
        </motion.div>

        <div className="relative">
          <div
            className="
              absolute left-1/2
              top-0
              bottom-0
              w-[2px]
              bg-cyan-500/40
            "
          />
          
          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -100 : 100,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
              }}
              className="
                relative
                flex
                justify-center
                mb-16
              "
            >
              <div
                className="
                  bg-white/5
                  backdrop-blur-md
                  border border-cyan-500/20
                  rounded-2xl
                  p-6
                  w-[400px]
                "
              >
                <span className="text-cyan-400 font-semibold">
                  {item.year}
                </span>
                
                <h3 className="text-white text-xl mt-2 font-semibold">
                  {item.title}
                </h3>
                
                <p className="text-gray-400 mt-3 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
              
              <div
                className="
                  absolute
                  left-1/2
                  top-6
                  -translate-x-1/2
                  w-5
                  h-5
                  rounded-full
                  bg-cyan-400
                  shadow-[0_0_20px_#00E5FF]
                "
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
