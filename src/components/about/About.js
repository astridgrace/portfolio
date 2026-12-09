import React from "react";
import Title from "../home/Title";
import AboutMe from "./AboutMe";
import FunFact from "./FunFact";
import MyServices from "./MyServices";
import { useLanguage } from "../../i18n/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  return (
    <section id="about" className="w-full">
      <Title title={t.titles.about[0]} subTitle={t.titles.about[1]} />
      <AboutMe />
      <Title title={t.titles.services[0]} subTitle={t.titles.services[1]} />
      <MyServices />
      <Title title={t.titles.funFact[0]} subTitle={t.titles.funFact[1]} />
      <FunFact />
    </section>
  );
};

export default About;
