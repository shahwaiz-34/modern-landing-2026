import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HashLink } from 'react-router-hash-link';
import { Menu, X } from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = ['Home', 'Service', 'Approach', 'Reachout'];

  // 1. Parent Container Variants (Handles the stagger logic)
  const menuVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        staggerChildren: 0.08, // Time between each link appearing
        delayChildren: 0.1     // Slight delay before starting the stagger
      }
    },
    exit: { 
      opacity: 0, 
      transition: { staggerChildren: 0.05, staggerDirection: -1 } 
    }
  };

  // 2. Individual Link Variants (The actual animation for each item)
  const linkVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -10 }
  };

  return (
    <nav className='fixed top-2 z-50 w-[96%] md:w-[98%] left-0 right-0 mx-auto bg-white/90 backdrop-blur-md shadow-sm p-3 rounded-xl border border-gray-100'>
      <div className="flex justify-between items-center px-4 md:pr-6 w-full max-w-[1600px] mx-auto relative">
        
        {/* Logo */}
        <motion.div whileHover={{ scale: 1.1 }} className="w-10 h-10 rounded-full border-2 border-[#5a22c7] flex items-center justify-center cursor-pointer group">
          <div className="w-3 h-3 bg-[#5a22c7] rounded-full group-hover:scale-125 transition-transform"></div>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-12 text-[11px] font-black uppercase tracking-[0.2em] text-black/80">
          {navLinks.map((item) => (
            <HashLink smooth key={item} to={`#${item.toLowerCase()}`} className="hover:text-[#5a22c7] transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#5a22c7] transition-all group-hover:w-full" />
            </HashLink>
          ))}
        </div>

        {/* Toggle Button */}
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="bg-black text-white p-3 rounded-full hover:bg-[#5a22c7] transition-all shadow-lg z-50"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </div>

      {/* --- Mobile Menu Overlay with Stagger --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-6 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((item) => (
              <motion.div key={item} variants={linkVariants}>
                <HashLink 
                  smooth 
                  to={`#${item.toLowerCase()}`} 
                  onClick={() => setIsOpen(false)}
                  className="block text-[13px] font-black uppercase tracking-[0.2em] text-black/80 hover:text-[#5a22c7]"
                >
                  {item}
                </HashLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;