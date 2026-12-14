"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background-outer"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.3, delay: 0.6, ease: "easeInOut" }}
      onAnimationComplete={() => setIsVisible(false)}
    >
      <motion.div
        className="flex items-center justify-center gap-1 text-white text-5xl font-bold tracking-tight relative w-64 h-20"
        initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <img 
          src="/brandex_media_logo.png" 
          alt="BrandEx Media" 
          title="BrandEx Media creative and digital marketing agency"
          className="absolute inset-0 w-full h-full object-contain opacity-100 z-10" 
        />
      </motion.div>
    </motion.div>
  );
}
