import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { FiMaximize2 } from "react-icons/fi";
import { EASE } from "../effects/Reveal";

// Project card that tilts in 3D under the mouse, with a light reflection.
// Clicking it opens the project full screen (see ProjectModal).
const ProjectsCard = ({ project, category, imageAlt, layoutPrefix, index, onOpen, viewLabel }) => {
  const ref = useRef(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18 };
  const rotateX = useSpring(useTransform(py, [0, 1], [10, -10]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-12, 12]), spring);
  const glareX = useTransform(px, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(py, [0, 1], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.18), transparent 55%)`;

  const handleMove = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };
  const open = () => {
    // Straighten the card instantly so the opening animation starts flat.
    px.set(0.5);
    py.set(0.5);
    rotateX.jump(0);
    rotateY.jump(0);
    onOpen(project);
  };

  return (
    <motion.div
      className="w-full py-6 border-b border-b-zinc-800/70"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.12, ease: EASE }}
      style={{ perspective: 1000 }}
    >
      <motion.button
        ref={ref}
        type="button"
        onClick={open}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        aria-label={`${viewLabel}: ${project.title}`}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileTap={{ scale: 0.97 }}
        className="group w-full flex flex-col items-center text-center rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-designColor"
      >
        <motion.div
          layoutId={`${layoutPrefix}-image-${project.title}`}
          className="w-full h-52 md:h-60 xl:h-64 mb-4 overflow-hidden relative rounded-2xl bg-[#0c1018] border border-zinc-800/60 shadow-testShwdow group-hover:shadow-greenShadow transition-shadow"
        >
          <img
            className="w-full h-full object-cover scale-100 group-hover:scale-110 duration-700"
            src={project.image}
            alt={imageAlt}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <motion.div className="absolute inset-0 pointer-events-none" style={{ background: glare }} />
          <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition">
            <FiMaximize2 />
          </span>
        </motion.div>
        <h3
          className="font-titleFont text-lg font-semibold text-textColor group-hover:text-designColor transition-colors"
          style={{ transform: "translateZ(30px)" }}
        >
          {project.title}
        </h3>
        <p className="text-sm text-textColor/70" style={{ transform: "translateZ(20px)" }}>
          {category}
        </p>
      </motion.button>
    </motion.div>
  );
};

export default ProjectsCard;
