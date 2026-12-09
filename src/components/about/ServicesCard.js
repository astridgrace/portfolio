import React from "react";
import { motion } from "framer-motion";
import { EASE } from "../effects/Reveal";

const ServicesCard = ({ icons, title, subTitle, index = 0 }) => {
  return (
    <motion.div
      className="group py-8 px-6 flex flex-col items-start gap-3 border-r border-b border-zinc-800/60 hover:bg-designColor/5 transition-colors"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
    >
      <span className="text-3xl text-designColor mb-1 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6">
        {icons}
      </span>
      <h2 className="font-titleFont text-lg font-semibold text-textColor">{title}</h2>
      {subTitle && <p className="text-sm leading-6 text-textColor/80">{subTitle}</p>}
    </motion.div>
  );
};

export default ServicesCard;
