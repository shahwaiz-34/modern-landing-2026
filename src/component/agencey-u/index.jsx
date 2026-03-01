/* eslint-disable no-unused-vars */
import React, { useRef } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';

import Bg from './img/bg.png'

const ReachOutSection = () => {
  const ref = useRef(null);

  // Motion values for the magnetic effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth out the movement
  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate distance from center to move the "star"
    x.set((e.clientX - centerX) / 8);
    y.set((e.clientY - centerY) / 8);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className='m-4'>
    <section 
      id='reachout' 
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-screen bg-white rounded-2xl flex flex-col justify-between p-8 md:p-10 overflow-hidden select-none"
    >
      {/* Top Right Text */}
      <div className="flex justify-end">
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-[280px] text-[10px] md:text-[11px] font-bold leading-tight text-right uppercase tracking-tighter"
        >
          LET'S COLLABORATE AND CREATE SOMETHING EXTRAORDINARY. 
          CONTACT US TODAY TO EXPLORE LIMITLESS DESIGN SOLUTIONS 
          TAILED TO YOUR VISION.
        </motion.p>
      </div>

      {/* Central Star Element (Magnetic) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div 
          style={{ x: mouseX, y: mouseY }}
          initial={{ scale: 0.8, opacity: 0, rotate: -20 }}
          whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative w-100 h-100 md:w-96 md:h-96"
        >
          {/* Placeholder for your 3D Asset */}
          <div className="w-full h-full blur-sm opacity-20 animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
             <img className='w-full h-full m-auto' src={Bg} alt="bg-img" />
          </div>
        </motion.div>
      </div>

      {/* Bottom Large Heading */}
      <div className="z-10 mt-auto">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[18vw] md:text-[12vw] font-black leading-[0.8] tracking-tighter uppercase text-black"
        >
          REACH OUT <br /> NOW
        </motion.h2>
      </div>

      {/* Decorative dot or tiny link in corner if needed */}
      <div className="absolute bottom-10 right-10">
        <div className="w-3 h-3 bg-black rounded-full" />
      </div>
    </section>
    </div>
  );
};

export default ReachOutSection;