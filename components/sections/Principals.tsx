"use client";

import { motion } from "framer-motion";

export default function Principals() {
  const partners = [
    { name: "Kerala Minerals and Metals Ltd (KMML)", role: "Titanium Dioxide (TiO2) Manufacturer" },
    { name: "DCW Ltd", role: "Chemicals and Intermediates" },
    { name: "Global Tier-1 Partners", role: "Specialty Solutions" },
  ];

  return (
    <section id="principals" className="py-32 relative bg-[#0a1128] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-[#E63946]/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-[#E63946] uppercase mb-3">Our Principals</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Trusted Supply Network</h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">We collaborate with industry-leading manufacturers to ensure consistent, premium-grade chemical supply for our partners.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {partners.map((partner, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="w-full md:w-[calc(33.333%-2rem)] max-w-sm"
            >
              <div className="glass p-8 rounded-2xl h-full border border-white/5 hover:border-[#E63946]/30 transition-colors flex flex-col items-center text-center justify-center min-h-[250px] relative group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#E63946]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <h4 className="text-2xl font-bold text-white mb-4 relative z-10">{partner.name}</h4>
                <p className="text-[#E63946] font-medium tracking-wide relative z-10">{partner.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
