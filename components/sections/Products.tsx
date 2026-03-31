"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

import Link from "next/link";

export default function Products() {
  const categories = [
    { title: "Organic Pigments", count: "24+", tags: ["Phthalocyanine", "Azo", "High Performance"] },
    { title: "Inorganic Pigments & Chromes", count: "18+", tags: ["Chrome Yellow", "Chrome Orange", "Molybdate Orange"] },
    { title: "Paint Emulsions (Binders)", count: "12+", tags: ["Acrylic", "Styrene Acrylic", "VAE"] },
    { title: "Additives", count: "30+", tags: ["Dispersants", "Defoamers", "Thickeners"] },
    { title: "Construction Chemicals", count: "15+", tags: ["Admixtures", "Waterproofing", "Flooring Resins"] },
    { title: "Paver Chemicals", count: "8+", tags: ["Poly Colorants", "Hardening", "Mold Release"] }
  ];

  return (
    <section id="products" className="py-32 relative bg-[#060b14]">
      {/* Decorative Grid */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,rgba(230,57,70,0.05),transparent_70%)] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-3">Comprehensive Catalog</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white">Our Product Range</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative glass p-1 rounded-2xl overflow-hidden hover:shadow-[0_0_30px_rgba(230,57,70,0.15)] transition-all duration-300"
            >
              <div className="bg-[#0a1128] rounded-xl h-full p-8 relative overflow-hidden z-10">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-gradient-to-br from-[#E63946]/10 to-transparent rounded-full blur-xl group-hover:bg-[#E63946]/30 transition-colors" />
                
                <h4 className="text-2xl font-bold text-white mb-2 relative z-10 pr-12">{cat.title}</h4>
                <div className="absolute top-8 right-8 text-gray-500 font-mono text-sm border border-white/10 rounded-full px-2 py-1 bg-black/20">
                  {cat.count}
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {cat.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium text-gray-300 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>

                <motion.div 
                  initial={{ y: 0 }}
                  whileHover={{ y: -5 }}
                  className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-[#E63946] font-semibold text-sm cursor-pointer group/link"
                >
                  <Link href={`/products/${cat.title.toLowerCase().replace(/\s+/g, '-')}`} className="flex items-center gap-2 w-full">
                    <span className="group-hover/link:underline underline-offset-4">View Category Details</span>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <ChevronRight size={16} />
                    </motion.div>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
