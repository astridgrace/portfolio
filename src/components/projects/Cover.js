import React from "react";

// Project image, or a gradient cover with the title when there is no image.
const GRADIENTS = [
  "from-designColor via-[#3b5bdb] to-[#9B51E0]",
  "from-[#0f766e] via-[#0e7490] to-designColor",
  "from-[#9B51E0] via-[#c026d3] to-[#f97316]",
  "from-[#1e3a8a] via-designColor to-[#56CCF2]",
  "from-[#be123c] via-[#9B51E0] to-[#3b5bdb]",
];

const gradientFor = (title) =>
  GRADIENTS[[...title].reduce((sum, c) => sum + c.charCodeAt(0), 0) % GRADIENTS.length];

const Cover = ({ project, alt, zoom = true }) =>
  project.image ? (
    <img
      className={`w-full h-full object-cover ${zoom ? "scale-100 group-hover:scale-110 duration-700" : ""}`}
      src={project.image}
      alt={alt}
      loading="lazy"
    />
  ) : (
    <div
      role="img"
      aria-label={alt}
      className={`w-full h-full flex items-center justify-center px-6 text-center bg-gradient-to-br ${gradientFor(project.title)}`}
    >
      <span className="font-titleFont text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
        {project.title}
      </span>
    </div>
  );

export default Cover;
