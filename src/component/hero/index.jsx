/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import {  ArrowUpRight } from 'lucide-react';
import hero_img from './img/hero-img.png';
import Navbar from '../nav';

export default function HeroSection() {
  // Animation Variants
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <motion.section 
      id='home'
      initial="initial"
      animate="animate"
      className="min-h-screen py-5 bg-[#fcfcfc] rounded-3xl mx-2 mb-4 mt-20 md:mt-20 flex flex-col font-sans overflow-hidden relative selection:bg-purple-300 border border-gray-100 shadow-sm"
    >

      {/* --- Main Hero Content --- */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto relative px-6 md:px-12 flex flex-col justify-end lg:justify-center pb-12 z-10">
        
        {/* Decorative 3D Graphic */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: [0, -20, 0] // Floating effect
          }}
          transition={{ 
            opacity: { duration: 1 },
            scale: { duration: 1 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute left-[5%] lg:left-[0%] top-[20%] lg:top-[43%] -translate-y-1/2 w-[280px] h-[280px] md:w-[500px] md:h-[500px] lg:w-[650px] lg:h-[650px] z-0 pointer-events-none"
        >
          <img className='w-full h-full object-contain' src={hero_img} alt="Hero Visual" />
        </motion.div>

        {/* Floating Text Blocks (Desktop Only) */}
        <div className="absolute left-12 top-[35%] max-w-[150px] z-20 hidden xl:block">
          <motion.p {...fadeInUp} className="text-[11px] font-black leading-tight uppercase tracking-widest text-black border-l-2 border-[#5a22c7] pl-4">
            Unleashing<br/>boundless creativity<br/>for your brand
          </motion.p>
        </div>

        <div className="absolute left-12 bottom-[20%] max-w-[220px] z-20 hidden xl:block">
          <motion.p {...fadeInUp} className="text-[11px] font-black leading-tight uppercase tracking-widest text-black/60 font-poppins">
            Visionary designers<br/>dedicated to transforming<br/>your ideas into visual reality
          </motion.p>
        </div>

        {/* Right Content Area */}
        <div className="relative z-30 flex flex-col items-end w-full">
          
          {/* Stats Section */}
          <motion.div 
            variants={staggerContainer}
            className="flex gap-6 md:gap-14 mb-12 md:mb-24 mr-2 md:mr-10"
          >
            {[
              { val: "300", label: "Success\nProject" },
              { val: "200", label: "Product\nLaunches" },
              { val: "100", label: "Startup\nRaised" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp} className="flex flex-col items-center">
                <div className="flex items-start text-4xl md:text-6xl font-light text-black tracking-tighter">
                  <span className="text-[#5a22c7] text-xl md:text-2xl mt-2 font-bold">+</span>
                  {stat.val}
                </div>
                <p className="text-[9px] font-black text-center uppercase mt-2 leading-tight tracking-[0.2em] text-black/50 whitespace-pre-line">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Headline Area */}
          <div className="flex flex-col items-end w-full">
            <motion.a 
              href="#reach-out" 
              whileHover={{ x: 5 }}
              className="flex items-center gap-2 text-[#5a22c7] font-black text-lg md:text-2xl uppercase tracking-tighter mb-4 mr-2"
            >
              Reach Out <ArrowUpRight size={28} strokeWidth={2.5} />
            </motion.a>

            <motion.h1 
              variants={staggerContainer}
              className="text-right flex flex-col font-black text-[#0a0a0a] uppercase tracking-[-0.05em] w-full"
            >
              {["Limitless", "Design", "Solutions"].map((word, idx) => (
                <motion.span 
                  key={word}
                  variants={{
                    initial: { opacity: 0, x: 50 },
                    animate: { opacity: 1, x: 0 }
                  }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 + (idx * 0.1) }}
                  className={`text-[clamp(50px,15vw,160px)] leading-[0.8] font-sans ${idx === 1 ? 'text-[#5a22c7]' : ''}`}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>
          </div>
        </div>
      </main>

      {/* Background Subtle Gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-100/30 blur-[120px] rounded-full -z-10" />
    </motion.section>
  );
}