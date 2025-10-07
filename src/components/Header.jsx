import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", id: "#hero" },
    { name: "Projects", id: "#projects" },
    { name: "Contact", id: "#contact" },
  ];

  const scrollToSection = (id) => {
    const section = document.querySelector(id);
    if (section) {
      const yOffset = -80;
      const y =
        section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      <nav className="relative bg-transparent border-b border-gray-700/20 px-6 md:px-12 py-4 flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-extrabold text-brand-blue glow tracking-wide">
          Sanchita
        </h1>

        <ul className="hidden md:flex gap-8 text-sm font-semibold uppercase tracking-wider text-white">
          {menuItems.map((item) => (
            <li key={item.id} className="group relative">
              <button
                onClick={() => scrollToSection(item.id)}
                className="relative px-2 py-1 rounded-md transition-all duration-300 hover:text-brand-orange hover:bg-white/10"
              >
                {item.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-brand-orange transition-all duration-300 group-hover:w-full"></span>
              </button>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-white hover:text-brand-orange transition-colors duration-300"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/10 border-t border-gray-700/20 shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
          >
            <ul className="flex flex-col items-center gap-6 py-6 font-semibold uppercase tracking-wide text-white">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="px-3 py-2 rounded-md transition-all duration-300 hover:text-brand-orange hover:bg-white/10"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
