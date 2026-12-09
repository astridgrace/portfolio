import React from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import Reveal from "../effects/Reveal";

const AboutMe = () => {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col md:flex-row pb-6">
      <div className="w-full md:w-1/2 text-zinc-400 px-6 md:border-r-[1px] md:border-r-zinc-800 flex items-center">
        <Reveal x={-40} y={0} className="py-6">
          <h2 className="font-semibold text-textColor mb-2">{t.about.hello}</h2>
          <p className="text-base leading-6 text-textColor/80">{t.about.p1}</p>
          <p className="text-base leading-6 text-textColor/70 mt-3">{t.about.p2}</p>
        </Reveal>
      </div>
      <Reveal x={40} y={0} delay={0.15} className="w-full md:w-1/2 p-6">
        <ul className="flex flex-col gap-1">
          <li className="aboutRightLi">
            <span className="aboutRightLiSpan">{t.about.age}</span>
            22
          </li>
          <li className="aboutRightLi">
            <span className="aboutRightLiSpan">{t.about.residence}</span>
            Ouagadougou
          </li>
          <li className="aboutRightLi">
            <span className="aboutRightLiSpan">{t.about.freelance}</span>
            {t.about.available}
          </li>
        </ul>
      </Reveal>
    </div>
  );
};

export default AboutMe;
