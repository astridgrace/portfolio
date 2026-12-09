import React from "react";
import { motion } from "framer-motion";

const FunFactCard = ({ icon, des, index = 0 }) => {
  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ type: "spring", damping: 14, stiffness: 160, delay: index * 0.12 }}
    >
      <div className="w-full flex flex-col items-center gap-3 py-8 border-r border-r-zinc-800/60 border-b border-b-zinc-800/60">
        <span className="text-2xl text-designColor">{icon}</span>
        <p className="text-sm w-32 text-center text-textColor/80 hover:text-white duration-200 leading-5">
          {des}
        </p>
      </div>
    </motion.div>
  );
};

export default FunFactCard;
