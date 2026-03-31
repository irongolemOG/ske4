"use client";

import { motion } from "framer-motion";
import { ShieldCheck, CalendarCheck, MapPin, Award, Gem, Truck } from "lucide-react";

export default function Features() {
  const features = [
    { title: "Established 1990", description: "Over 3 decades of excellence in specialty chemical supply.", icon: <CalendarCheck size={32} /> },
    { title: "Authorized Distributor", description: "Official distributor for Tier-1 chemical manufacturers.", icon: <Award size={32} /> },
    { title: "Strong Supply Chain", description: "Robust distribution network across South India.", icon: <Truck size={32} /> },
    { title: "Technical Expertise", description: "Expert technical support and deep product knowledge.", icon: <Gem size={32} /> },
    { title: "Quality Assurance", description: "Consistent quality control and timely delivery.", icon: <ShieldCheck size={32} /> },
    { title: "Trusted Partner", description: "Long-term partnerships with leading manufacturers.", icon: <MapPin size={32} /> }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
  };

  return (
    <section id="about" className="py-32 relative bg-[#060b14] overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#0D1B2A]/80 via-[#060b14] to-[#060b14] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="inline-block"
          >
            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 mb-4 pb-2">
              Excellence in Chemical Supply
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto"
          >
            Sri Kartikeya Enterprises has been a cornerstone in the specialty chemical supply chain for over three decades, committed to quality, reliability, and technical expertise.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={item}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative glass p-8 rounded-2xl overflow-hidden hover:bg-white/[0.03] transition-colors border border-white/5 hover:border-[#E63946]/30 shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#E63946]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="mb-6 w-16 h-16 rounded-xl glass flex items-center justify-center text-[#E63946] group-hover:bg-[#E63946] group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
