/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Service_img from './img/n-1.webp'

const ServicesSection = () => {
  const services = [
    {
      title: "BRAND IDENTITY CREATION",
      description: "CRAFTING UNIQUE AND MEMORABLE BRAND IDENTITIES",
      bg: "bg-[#F5F5F7]",
      textColor: "text-black",
      iconColor: "text-[#6D28D9]",
    },
    {
      title: "WEB & MOBILE DESIGN",
      description: "CRAFTING UNIQUE AND MEMORABLE BRAND IDENTITIES",
      bg: "bg-[#581CFF]", // Vibrant purple from your screenshot
      textColor: "text-white",
      iconColor: "text-white",
      showGraphic: true, 
    },
    {
      title: "UX/UI DESIGN",
      description: "ENSURING INTUITIVE AND DELIGHTFUL USER EXPERIENCES",
      bg: "bg-[#F5F5F7]",
      textColor: "text-black",
      iconColor: "text-[#6D28D9]",
    },
  ];

  return (
    <section id='service' className="max-w-7xl mx-auto md:p-2 font-sans bg-[#ebeaea]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* Left Column: Sticky Header */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:sticky lg:top-8 bg-white rounded-[2rem] p-10 flex flex-col justify-between min-h-[500px] md:min-h-[600px] overflow-hidden border border-gray-100 shadow-sm"
        >
          <h1 className="text-6xl font-black leading-[0.9] tracking-tighter text-right md:text-left uppercase">
            EXPLORE OUR <br /> SERVICES
          </h1>
          
          {/* Main 3D Asset Placeholder */}
          <div className="relative mt-12 flex justify-center items-center">
            {/* Soft Glow Background */}
            <div className="absolute w-64 h-64  rounded-full" />
            
            {/* The "Sphere" Placeholder */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-90 h-90  border-white/50  flex items-center justify-center overflow-hidden"
            >
               <div className="absolute inset-0 top-1/2 left-1/2 opacity-10  flex justify-center  " />
               <img className='max-w-md h-full m-auto' src={Service_img} alt="img" />
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Service Cards */}
        <div className="flex flex-col gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`${service.bg} ${service.textColor} rounded-[2rem] p-10 flex flex-col justify-between min-h-[220px] relative overflow-hidden group cursor-pointer transition-all duration-300 shadow-sm hover:shadow-xl`}
            >
              <div className="relative z-10">
                <h3 className="text-3xl font-black max-w-[200px] leading-[0.85] tracking-tighter uppercase">
                  {service.title}
                </h3>
              </div>

              {/* Middle Card Graphic (The Cloud shape) */}
              {service.showGraphic && (
                <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-48 h-24 bg-white/20 blur-2xl rounded-[50%] group-hover:bg-white/30 transition-colors" />
              )}

              <div className="flex justify-end items-end gap-6 relative z-10 mt-12">
                <p className="text-[11px] font-black tracking-[0.15em] max-w-[220px] text-right leading-tight opacity-80 uppercase">
                  {service.description}
                </p>
                <motion.div
                   whileHover={{ rotate: 45 }}
                   className={`${service.iconColor} p-1`}
                >
                  <ArrowUpRight size={32} strokeWidth={3} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
