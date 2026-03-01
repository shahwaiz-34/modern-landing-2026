import React, { useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Play, X } from 'lucide-react';
import video_img from './img/video-img.png'

const ParallaxHero = () => {
  
  const containerRef = useRef(null);

  // Hook to track scroll progress over this specific container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Transform scroll progress into movement values
  // Lines move horizontally in opposite directions
  const xLeft = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const xRight = useTransform(scrollYProgress, [0, 1], [0, 150]);
  // Video moves slightly up to overlap the text
  const yVideo = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={containerRef} className="bg-[#ebeaea] text-white min-h-[100vh] w-full p-4 relative">
      <div className="sticky top-8 max-w-7xl mx-auto border p-4 border-white/10 rounded-[2rem] bg-[#0A0A0A] overflow-hidden">
        
        {/* Header Section with Parallax */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-16 relative z-10">
          <div className="flex-1 overflow-visible">
            <motion.h1 style={{ x: xLeft }} className="text-[12vw] lg:text-[7.5rem] font-black leading-[0.8] tracking-tighter uppercase whitespace-nowrap">
              DISCOVER THE
            </motion.h1>
            <motion.h1 style={{ x: xRight }} className="text-[12vw] lg:text-[7.5rem] font-black leading-[0.8] tracking-tighter uppercase whitespace-nowrap text-[#5D26FF]">
              POWER
            </motion.h1>
            <motion.h1 style={{ x: xLeft }} className="text-[12vw] lg:text-[7.5rem] font-black leading-[0.8] tracking-tighter uppercase whitespace-nowrap">
              OF INFINITE
            </motion.h1>
            <motion.h1 style={{ x: xRight }} className="text-[12vw] lg:text-[7.5rem] font-black leading-[0.8] tracking-tighter uppercase whitespace-nowrap">
              DESIGN
            </motion.h1>
          </div>

          <div className="lg:max-w-[300px] text-right self-end lg:self-start pt-4">
            <p className="text-[10px] md:text-xs font-bold leading-tight tracking-[0.2em] uppercase opacity-60">
              WE BREAK BOUNDARIES AND PUSH THE LIMITS. SCROLL TO EXPLORE THE MOTION.
            </p>
          </div>
        </div>

        <div className="m-2 rounded-2xl h-[80vh] overflow-hidden">
          <img className='w-full h-full object-cover m-auto' src={video_img} alt="video-img" />
        </div>
        

      
      </div>
    </section>
  );
};

export default ParallaxHero;