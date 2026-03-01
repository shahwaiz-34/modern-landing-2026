/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import Book from './img/book.png'
import pen from './img/pen.png'
import Cessier from './img/cessier.png'


const ApproachSection = () => {
  const cards = [
    {
      title: "DEEP DISCOVERY",
      description:
        "WE BEGIN BY IMMERSING OURSELVES IN YOUR BRAND. THROUGH THOROUGH RESEARCH AND COMPREHENSIVE DISCUSSIONS, WE GAIN A DEEP UNDERSTANDING OF YOUR VISION, GOALS, AND TARGET AUDIENCE.",
      isPrimary: false,
      bg : pen
    },
    {
      title: "CREATIVE IDEATION",
      description:
        "OUR TEAM OF TALENTED DESIGNERS AND STRATEGISTS BRAINSTORM AND EXPLORE A MULTITUDE OF IDEAS. WE BELIEVE IN THE POWER OF COLLABORATION AND THE LIMITLESS POTENTIAL OF COLLECTIVE CREATIVITY.",
      isPrimary: true,
      bg : Book
    },
    {
      title: "TAILORED DESIGN",
      description:
        "WE CRAFT BESPOKE DESIGNS THAT REFLECT THE UNIQUE IDENTITY OF YOUR BRAND. WHETHER IT'S A SLEEK WEBSITE, AN EYE-CATCHING LOGO, OR ENGAGING MARKETING MATERIALS.",
      isPrimary: false,
      bg : Cessier
    },
  ];

  return (
    <section id="approach" className="bg-[#ebeaea] py-10 px-6 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-10">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="max-w-sm text-[11px] font-black leading-tight text-gray-900 uppercase tracking-tighter"
          >
            OUR APPROACH IS ROOTED IN A COMMITMENT TO PUSHING THE LIMITS OF
            CREATIVITY AND DELIVERING SOLUTIONS THAT ARE AS UNIQUE AS YOUR BRAND
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-black text-right leading-[0.85] tracking-tighter text-gray-900"
          >
            OUR EXCELLENT <br /> <span className="text-gray-800">APPROACH</span>
          </motion.h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              // Entry Animation
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.23, 1, 0.32, 1], // Custom cubic-bezier for a "snappy" feel
              }}
              viewport={{ once: true }}
              // Hover Interaction
              whileHover={{
                y: -12,
                scale: card.isPrimary ? 1.03 : 1.02,
                boxShadow: "0px 20px 40px rgba(0,0,0,0.1)",
              }}
              whileTap={{ scale: 0.98 }}
              className={`cursor-pointer relative rounded-[2.5rem] p-10 flex flex-col justify-between min-h-[550px] transition-colors duration-300 ${
                card.isPrimary
                  ? "bg-[#5D17EB] text-white"
                  : "bg-white text-black border border-gray-100"
              }`}
            >
              {/* Card Title */}
              <div className="text-right">
                <h3 className="text-3xl font-black leading-none uppercase text-center tracking-tighter">
                  {card.title.split(" ")[0]} <br /> {card.title.split(" ")[1]}
                </h3>
              </div>

              {/* Placeholder for 3D Images */}
              <motion.div
                className="flex-grow flex items-center justify-center"
                whileHover={{ rotate: 5, scale: 1.1 }} // Subtle wiggle on the image placeholder
              >
                <div
                  className={`w-40 h-40 rounded-full ${card.isPrimary ? "bg-[#5D17EB]" : "bg-white"}`}
                />
                <div className="absolute w-50 h-50 rounded-xl flex items-center justify-center">
                   <img className="w-full h-full m-auto" src={card.bg} alt={card.bg}/>
                </div>
              </motion.div>

              {/* Card Description */}
              <div>
                <p className="text-[11px] leading-[1.4] font-bold uppercase tracking-tight opacity-90">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
