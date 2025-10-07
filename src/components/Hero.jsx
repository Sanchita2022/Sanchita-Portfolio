import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Overlay for better contrast */}

      {/* Hero Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-3xl bg-white/20 backdrop-blur-md rounded-2xl shadow-2xl p-10"
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* <motion.h2
          className="text-4xl md:text-6xl font-extrabold mb-6 text-white glow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
        >
          Hi — I’m <span className="text-brand-blue">Sanchita</span>
        </motion.h2> */}
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-[#fbd3e9] via-[#f8b195] to-[#c06c84] animate-softshine"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Hi — I’m{" "}
          <motion.span
            className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#f8b195] via-[#f67280] to-[#c06c84]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.5, 1, 0.8, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            Sanchita
          </motion.span>
          <span className="absolute inset-0 blur-2xl bg-gradient-to-r from-[#fbd3e9]/30 via-[#f8b195]/20 to-[#c06c84]/30 opacity-50 -z-10"></span>
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-white/80 mb-8"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          A frontend developer building clean and accessible web apps with{" "}
          <span className="text-brand-orange font-semibold">React</span>.
        </motion.p>

        {/* <motion.div
          className="flex justify-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
        >
          <a
            href="#projects"
            className="btn bg-brand-orange text-white shadow-lg hover:shadow-xl hover:bg-brand-red transition-all duration-300"
          >
            See Projects
          </a>
          <a
            href="/resume.pdf"
            className="btn border border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white transition-all duration-300"
          >
            Download CV
          </a>
        </motion.div> */}
        <motion.div
          className="flex justify-center gap-8 mt-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
        >
          <a
            href="#projects"
            className="relative inline-flex items-center justify-center px-8 py-3 
               text-lg font-semibold text-white bg-gradient-to-r from-[#fd9202] to-[#e50318]
               rounded-full shadow-[0_0_15px_rgba(253,146,2,0.5)]
               hover:shadow-[0_0_25px_rgba(253,146,2,0.8)]
               hover:scale-105 transition-all duration-300 ease-out
               overflow-hidden group"
          >
            <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></span>
            See Projects 🚀
          </a>

          <a
            href="/resume.pdf"
            className="relative inline-flex items-center justify-center px-8 py-3 
             text-lg font-semibold text-white 
             bg-gradient-to-r from-[#e50318] to-[#7e2ce2]
             rounded-full shadow-[0_0_15px_rgba(126,44,226,0.5)]
             hover:shadow-[0_0_25px_rgba(126,44,226,0.8)]
             hover:scale-105 transition-all duration-300 ease-out
             overflow-hidden group"
          >
            <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></span>
            <span className="relative">Download CV 📄</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
