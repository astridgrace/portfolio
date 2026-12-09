import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiX } from "react-icons/fi";
import { EASE } from "../effects/Reveal";
import Cover from "./Cover";

// Full-screen view of a project. The image flies from the card to here
// thanks to the shared `layoutId`.
const ProjectModal = ({ project, category, description, imageAlt, layoutPrefix, labels, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        className="absolute inset-0 bg-black/75 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        onClick={onClose}
      />

      <div className="relative w-full max-w-4xl max-h-full overflow-y-auto rounded-3xl bg-surfaceColor border border-zinc-800">
        <motion.div
          layoutId={`${layoutPrefix}-image-${project.title}`}
          className="w-full h-64 md:h-[28rem] overflow-hidden rounded-t-3xl bg-[#0c1018]"
          transition={{ duration: 0.6, ease: EASE }}
        >
          <Cover project={project} alt={imageAlt} zoom={false} />
        </motion.div>

        <motion.div
          className="p-6 md:p-8 flex flex-col gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.5, ease: EASE } }}
          exit={{ opacity: 0, y: 20, transition: { duration: 0.2 } }}
        >
          <div>
            <p className="text-sm uppercase tracking-widest text-designColor">{category}</p>
            <h2 className="font-titleFont text-3xl md:text-4xl font-bold text-textColor mt-1">
              {project.title}
            </h2>
          </div>
          {description && <p className="text-base leading-7 text-textColor/80">{description}</p>}
          {project.tech && project.tech.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <li
                  key={item}
                  className="text-xs px-2.5 py-1 rounded-full border border-designColor/40 text-designColor bg-designColor/10"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit h-11 px-5 rounded-xl bg-designColor text-slate-950 text-sm font-semibold flex items-center gap-2 hover:shadow-greenShadow transition"
            >
              {labels.visit} <FiExternalLink />
            </a>
          )}
        </motion.div>

        <motion.button
          type="button"
          onClick={onClose}
          aria-label={labels.close}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur text-white text-xl flex items-center justify-center hover:bg-designColor hover:text-slate-950 transition-colors"
          initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, transition: { delay: 0.3 } }}
          exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.15 } }}
        >
          <FiX />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProjectModal;
