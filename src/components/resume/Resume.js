import React from "react";
import Title from "../home/Title";
import Education from "./Education";
import Skills from "./Skills";
import { useLanguage } from "../../i18n/LanguageContext";

const Resume = () => {
  const { t } = useLanguage();
  return (
    <section id="resume">
      <Title title={t.titles.resume[0]} subTitle={t.titles.resume[1]} />
      <Education />
      <Title title={t.titles.skills[0]} subTitle={t.titles.skills[1]} />
      <Skills />
    </section>
  );
};

export default Resume;
