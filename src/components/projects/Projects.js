import React, { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import { FaGithub } from "react-icons/fa";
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
    link: "https://github.com/astridgrace/speak_now",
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
  {
    title: "Stock Management",
    category: "mobileApp",
    description: {
      en: "An offline-first stock management app for shops: products and categories, stock in and out, low-stock alerts, barcodes, users with roles and PIN login, and a full audit log of every change.",
      fr: "Une application de gestion de stock pour boutiques, qui fonctionne hors ligne : produits et catégories, entrées et sorties de stock, alertes de stock bas, codes-barres, utilisateurs avec rôles et connexion par code PIN, et historique complet de chaque modification.",
    },
    tech: ["Flutter", "Dart", "Drift (SQLite)", "Riverpod"],
  },
  {
    title: "EduManage",
    category: "webApp",
    description: {
      en: "A school management web app: classes, subjects, students, grading periods, grades and report cards, with role-based permissions.",
      fr: "Une application web de gestion scolaire : classes, matières, élèves, périodes, notes et relevés de notes, avec des permissions par rôle.",
    },
    tech: ["Laravel", "PHP", "Livewire", "Tailwind CSS"],
  },
  {
    title: "GTB — Sewing Workshop",
    category: "website",
    description: {
      en: "Website for a tailoring and training workshop: services, featured courses, ready-to-wear collection, gallery, testimonials and contact page.",
      fr: "Site web d’un atelier de couture et de formation : services, formations à la une, collection prêt-à-porter, galerie, témoignages et page de contact.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/astridgrace/GTB_website",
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
  {
    title: "Customer Search (CRM)",
    category: "challenge",
    description: {
      en: "Frontend coding challenge: a searchable customer list for a CRM, with a live name filter, a city filter and an option to highlight the oldest customer in each city.",
      fr: "Test technique frontend : une liste de clients consultable pour un CRM, avec filtre par nom en direct, filtre par ville et option pour mettre en avant le client le plus âgé de chaque ville.",
    },
    tech: ["React", "TypeScript", "Vite"],
    link: "https://github.com/astridgrace/react_challenge",
  },
  {
    title: "Adventurer Game",
    category: "game",
    description: {
      en: "A small top-down adventure game in Python: a player character exploring a tile map designed with Tiled.",
      fr: "Un petit jeu d’aventure en vue de dessus en Python : un personnage qui explore une carte en tuiles conçue avec Tiled.",
    },
    tech: ["Python", "Pygame", "Tiled"],
    link: "https://github.com/astridgrace/gamepy",
  },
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

        <div className="w-full flex justify-center px-6 pt-8 pb-2">
          <a
            href="https://github.com/astridgrace"
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 px-6 rounded-xl border border-zinc-700 text-sm font-semibold flex items-center gap-2 hover:border-designColor hover:text-designColor transition"
          >
            <FaGithub className="text-lg" /> {t.projects.allOnGithub}
          </a>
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
