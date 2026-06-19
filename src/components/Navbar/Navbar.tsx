import { motion } from "framer-motion";
import { Link } from "react-scroll";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/20 border-b border-cyan-500/20"
    >
      <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="text-cyan-400 text-2xl font-bold cursor-pointer"
        >
          GB
        </Link>
        
        <ul className="hidden md:flex gap-8 text-gray-300">
          <li className="hover:text-cyan-400 cursor-pointer">
            <Link to="about" spy={true} smooth={true} offset={-80} duration={500} activeClass="text-cyan-400 font-semibold">
              About
            </Link>
          </li>
          <li className="hover:text-cyan-400 cursor-pointer">
            <Link to="skills" spy={true} smooth={true} offset={-80} duration={500} activeClass="text-cyan-400 font-semibold">
              Skills
            </Link>
          </li>
          <li className="hover:text-cyan-400 cursor-pointer">
            <Link to="projects" spy={true} smooth={true} offset={-80} duration={500} activeClass="text-cyan-400 font-semibold">
              Projects
            </Link>
          </li>
          <li className="hover:text-cyan-400 cursor-pointer">
            <Link to="contact" spy={true} smooth={true} offset={-80} duration={500} activeClass="text-cyan-400 font-semibold">
              Contact
            </Link>
          </li>
        </ul>

        <button className="border border-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition cursor-pointer">
          Resume
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
