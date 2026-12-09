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
// A project without `image` gets a gradient cover with its title.
const PROJECTS = [
  {
    title: "Speak Now",
    category: "thesis",
    description: {
      en: "My Bachelor's thesis: a mobile app for anonymous, secure reporting of harassment, abuse of power and discrimination in schools in Burkina Faso. Students sign in with their school's QR code and a password stored only on their phone, submit reports with photo or audio evidence, and follow their status with an anonymous tracking ID. A web portal lets each school manage reports, and a super-admin dashboard creates schools, generates QR codes and shows anonymised statistics. Designed with 2TUP and UML; publicly defended in July 2025.",
      fr: "Mon mémoire de licence : une application mobile de signalement anonyme et sécurisé du harcèlement, des abus de pouvoir et des discriminations en milieu scolaire au Burkina Faso. Les élèves se connectent avec le QR code de leur établissement et un mot de passe stocké uniquement sur leur téléphone, envoient des signalements avec photo ou audio, et suivent leur statut grâce à un identifiant anonyme. Un portail web permet à chaque établissement de gérer les signalements, et un tableau de bord super-administrateur crée les écoles, génère les QR codes et affiche des statistiques anonymisées. Conçue avec 2TUP et UML ; soutenue publiquement en juillet 2025.",
    },
    tech: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Row-Level Security", "UML"],
  },
  {
    title: "BIT Admissions",
    category: "bitAdmissions",
    link: "https://bit.edu.bf/",
    description: {
      en: "The admissions website of the Burkina Institute of Technology, which I developed and whose admissions process I then managed as admissions assistant.",
      fr: "Le site d’admission du Burkina Institute of Technology, que j’ai développé et dont j’ai ensuite géré le processus d’admission en tant qu’assistante des admissions.",
    },
  },
  {
    title: "Life Cycle",
    category: "bitInternal",
    description: {
      en: "An internal application of the Burkina Institute of Technology that I developed.",
      fr: "Une application interne du Burkina Institute of Technology que j’ai développée.",
    },
  },
  { title: "Snitch Up", category: "mobileAppTeam", image: workImgThree },
  {
    title: "E-clean",
    category: "hackathon",
    image: workImgFour,
    description: {
      en: "A digital solution to a local environmental problem: waste management. This project won Hackathon 226.",
      fr: "Une solution numérique à un problème environnemental local : la gestion des déchets. Ce projet a remporté le Hackathon 226.",
    },
  },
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
