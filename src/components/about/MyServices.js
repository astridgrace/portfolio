import React from "react";
import { FaDatabase } from "react-icons/fa";
import { AiTwotoneAppstore } from "react-icons/ai";
import { SiAntdesign } from "react-icons/si";
import { BiCodeAlt } from "react-icons/bi";
import ServicesCard from "./ServicesCard";
import { useLanguage } from "../../i18n/LanguageContext";

const ICONS = [<BiCodeAlt />, <SiAntdesign />, <AiTwotoneAppstore />, <FaDatabase />];

const MyServices = () => {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      {t.services.map((service, i) => (
        <ServicesCard
          key={i}
          index={i}
          icons={ICONS[i]}
          title={service.title}
          subTitle={service.text}
        />
      ))}
    </div>
  );
};

export default MyServices;
