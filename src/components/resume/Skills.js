import React from "react";
import { SiArtstation } from "react-icons/si";
import { FaFlag } from "react-icons/fa";
import { BiCodeAlt } from "react-icons/bi";
import { IoIosPaper } from "react-icons/io";
import { GiCheckMark } from "react-icons/gi";
import { FaCertificate } from "react-icons/fa";
import { motion } from "framer-motion";
import ResumeTitle from "./ResumeTitle";
import { useLanguage } from "../../i18n/LanguageContext";

// Add or remove technologies here.
const CODING = [
  "Flutter",
  "Dart",
  "Laravel",
  "PHP",
  "Python",
  "HTML",
  "CSS",
  "Supabase (PostgreSQL)",
  "MySQL",
  "Git",
];

const Tags = ({ items }) => (
  <motion.ul
    className="py-4 flex flex-wrap gap-2"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.4 }}
    variants={{ show: { transition: { staggerChildren: 0.07 } } }}
  >
    {items.map((item) => (
      <motion.li
        key={item}
        variants={{
          hidden: { opacity: 0, y: 20, scale: 0.8 },
          show: { opacity: 1, y: 0, scale: 1 },
        }}
        whileHover={{ y: -3, scale: 1.05 }}
        className="text-sm px-3 py-1.5 rounded-full border border-designColor/40 text-designColor bg-designColor/10 cursor-default"
      >
        {item}
      </motion.li>
    ))}
  </motion.ul>
);

const Column = ({ children }) => (
  <div className="col-span-9 md:col-span-4">{children}</div>
);

const Divider = () => (
  <div className="w-full h-full hidden lgl:flex justify-center items-center">
    <span className="w-[1px] h-full bg-zinc-800 inline-flex"></span>
  </div>
);

const Skills = () => {
  const { t } = useLanguage();
  const s = t.skills;

  return (
    <div className="w-full grid grid-cols-9 gap-x-10 lgl:gap-x-0 gap-y-6 px-6 pb-6">
      <Column>
        <ResumeTitle title={s.coding} icon={<BiCodeAlt />} />
        <Tags items={CODING} />
      </Column>
      <Divider />
      <Column>
        <ResumeTitle title={s.design} icon={<SiArtstation />} />
        <Tags items={s.designList} />
      </Column>

      <Column>
        <ResumeTitle title={s.languages} icon={<FaFlag />} />
        <ul className="py-4 flex flex-col">
          {s.languageList.map(({ name, level }) => (
            <li
              key={name}
              className="flex justify-between py-2 border-b-[1px] border-zinc-800 text-textColor"
            >
              {name}
              <span className="text-sm text-textColor/60">{level}</span>
            </li>
          ))}
        </ul>
      </Column>
      <Divider />
      <Column>
        <ResumeTitle title={s.knowledge} icon={<IoIosPaper />} />
        <ul className="py-4 flex flex-col gap-2">
          {s.knowledgeList.map((item) => (
            <li key={item} className="flex items-center gap-4 text-textColor">
              <span className="text-designColor text-lg">
                <GiCheckMark />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Column>

      <div className="col-span-9">
        <ResumeTitle title={s.certifications} icon={<FaCertificate />} />
        <ul className="py-4 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
          {s.certificationList.map((item) => (
            <li key={item} className="flex items-start gap-3 text-textColor">
              <span className="text-designColor text-lg mt-0.5">
                <GiCheckMark />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Skills;
