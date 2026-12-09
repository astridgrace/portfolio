import React from "react";
import { BsTrophyFill } from "react-icons/bs";
import { SiAntdesign } from "react-icons/si";
import { FaUsers } from "react-icons/fa";
import FunFactCard from "./FunFactCard";
import { useLanguage } from "../../i18n/LanguageContext";

const ICONS = [<BsTrophyFill />, <SiAntdesign />, <FaUsers />];

const FunFact = () => {
  const { t } = useLanguage();
  return (
    <div className="px-0 grid grid-cols-2 md:grid-cols-3 pb-10">
      {t.funFacts.map((text, i) => (
        <FunFactCard key={i} index={i} icon={ICONS[i]} des={text} />
      ))}
    </div>
  );
};

export default FunFact;
