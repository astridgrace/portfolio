import React from "react";
import { motion } from "framer-motion";
import { EASE } from "../effects/Reveal";

// Section title: the blue bar grows, then the words slide in.
const Title = ({ title, subTitle }) => {
  return (
    <motion.h1
      className="font-titleFont font-bold text-2xl capitalize text-textColor flex items-center gap-3 px-6 py-4 border-b border-b-zinc-800 overflow-hidden"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
    >
      <motion.span
        className="w-1.5 h-8 rounded-full bg-designColor inline-block origin-bottom"
        variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1 } }}
        transition={{ duration: 0.5, ease: EASE }}
      />
      <motion.span
        className="text-designColor"
        variants={{ hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0 } }}
        transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
      >
        {title}
      </motion.span>
      <motion.span
        className="text-textColor/90"
        variants={{ hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0 } }}
        transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
      >
        {subTitle}
      </motion.span>
    </motion.h1>
  );
};

export default Title;
