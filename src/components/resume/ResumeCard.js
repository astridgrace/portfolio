import React from "react";
import { motion } from "framer-motion";
import { EASE } from "../effects/Reveal";

const ResumeCard = ({ badge, current = false, title, subTitle, des, index = 0 }) => {
  return (
    <motion.div
      className="w-full py-6 flex flex-col gap-2.5 border-b-[1px] border-b-zinc-800"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: EASE }}
    >
      <h6
        className={`w-fit px-3 text-center text-sm py-[1px] border-[1px] rounded-sm ${
          current
            ? "text-designColor border-designColor"
            : "text-[#999] border-zinc-600"
        }`}
      >
        {badge}
      </h6>
      <h2 className="text-lg font-titleFont text-gray-200 font-medium">{title}</h2>
      <p className="text-sm text-[#999] -mt-2">{subTitle}</p>
      <p className="text-base text-[#999] font-medium pr-10">{des}</p>
    </motion.div>
  );
};

export default ResumeCard;
