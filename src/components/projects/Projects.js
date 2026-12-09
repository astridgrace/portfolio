import React, { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import {
  workImgOne,
  workImgTwo,
  workImgThree,
  workImgFour,
  workImgSix,
} from "../../assets";
import Title from "../home/Title";
import ProjectsCard from "./ProjectsCard";
import ProjectModal from "./ProjectModal";
import { useLanguage } from "../../i18n/LanguageContext";

// To add a project: add an entry here. `category` is a key of
// `projects` in src/i18n/translations.js. `description`, `tech` and `link`
// are optional and appear in the full-screen view, e.g.:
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
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);
  // This section is rendered twice (mobile and desktop layouts), so each copy
  // gets its own prefix for the shared image animation.
  const layoutPrefix = useId().replace(/:/g, "");

  return (
    <section id="projects">
      <Title title={t.titles.projects[0]} subTitle={t.titles.projects[1]} />
      <LayoutGroup id={layoutPrefix}>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-6 lgl:gap-x-10 px-6">
          {PROJECTS.map((project, index) => (
            <ProjectsCard
              key={project.title}
              project={project}
              index={index}
              category={t.projects[project.category]}
              imageAlt={`${t.projects.imageAlt} ${project.title}`}
              layoutPrefix={layoutPrefix}
              viewLabel={t.projects.viewDetails}
              onOpen={setSelected}
            />
          ))}
        </div>

        {createPortal(
          <AnimatePresence>
            {selected && (
              <ProjectModal
                key={selected.title}
                project={selected}
                category={t.projects[selected.category]}
                description={selected.description?.[lang]}
                imageAlt={`${t.projects.imageAlt} ${selected.title}`}
                layoutPrefix={layoutPrefix}
                labels={t.projects}
                onClose={close}
              />
            )}
          </AnimatePresence>,
          document.body
        )}
      </LayoutGroup>
    </section>
  );
};

export default Projects;
