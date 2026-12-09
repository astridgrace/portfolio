import React from "react";
import {
  workImgOne,
  workImgTwo,
  workImgThree,
  workImgFour,
  workImgSix,
} from "../../assets";
import Title from "../home/Title";
import ProjectsCard from "./ProjectsCard";
import { useLanguage } from "../../i18n/LanguageContext";

// To add a project: add an entry here. `category` is a key of
// `projects` in src/i18n/translations.js. `description`, `tech` and `link`
// are optional, e.g.:
//   description: { en: "...", fr: "..." },
//   tech: ["Flutter", "Laravel"],
//   link: "https://github.com/astridgrace/...",
const PROJECTS = [
  { title: "Snitch Up", category: "mobileAppTeam", image: workImgThree },
  { title: "E-clean", category: "mobileApp", image: workImgFour },
  { title: "BTP", category: "logo", image: workImgOne },
  { title: "Fast Drop", category: "mobileAppTeam", image: workImgSix },
  { title: "BIT APP", category: "mobileApp", image: workImgTwo },
  { title: "Portfolio V2", category: "uiFrontend", image: workImgFour },
  { title: "Analytics Dashboard", category: "webApp", image: workImgThree },
];

const Projects = () => {
  const { lang, t } = useLanguage();
  return (
    <section id="projects">
      <Title title={t.titles.projects[0]} subTitle={t.titles.projects[1]} />
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-6 lgl:gap-x-10 px-6">
        {PROJECTS.map((project) => (
          <ProjectsCard
            key={project.title}
            title={project.title}
            category={t.projects[project.category]}
            image={project.image}
            imageAlt={`${t.projects.imageAlt} ${project.title}`}
            description={project.description?.[lang]}
            tech={project.tech}
            link={project.link}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
