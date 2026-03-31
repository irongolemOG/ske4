"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Intro3D() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Hide the intro after the animation completes
    const timer = setTimeout(() => {
      setShow(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          initial={{ y: 0 }}
          exit={{ 
            y: "-100%", 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[100] bg-[#060b14] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Animated 3D-like typography */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotateX: 45 }}
            animate={{ 
              scale: 1, 
              opacity: 1, 
              rotateX: 0,
              transition: { duration: 1.2, ease: "easeOut" }
            }}
            exit={{ 
              scale: 1.1, 
              opacity: 0,
              transition: { duration: 0.5, ease: "easeIn" }
            }}
            className="perspective-[1000px] flex items-center justify-center transform-style-3d"
          >
            <h1 
              className="text-8xl md:text-[12rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-300 to-gray-500"
              style={{
                textShadow: "0 10px 30px rgba(0,0,0,0.8), 0 20px 0px rgba(255,255,255,0.05)",
                WebkitTextStroke: "2px rgba(255,255,255,0.1)"
              }}
            >
              SKE
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              transition: { delay: 0.8, duration: 1 }
            }}
            exit={{ opacity: 0 }}
            className="mt-8 relative"
          >
            <div className="text-[#E63946] font-mono tracking-[0.3em] uppercase text-sm">
              Chemical Enterprise
            </div>
            
            {/* Loading Bar */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-white/10 overflow-hidden">
              <motion.div 
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                className="w-full h-full bg-[#E63946]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
