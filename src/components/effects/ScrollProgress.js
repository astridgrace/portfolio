import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

// Thin gradient bar at the top of the screen that fills as you scroll.
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 origin-left z-[60] bg-gradient-to-r from-designColor via-[#56CCF2] to-[#9B51E0]"
    />
  );
};

export default ScrollProgress;
