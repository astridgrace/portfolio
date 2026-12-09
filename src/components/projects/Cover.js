import React from "react";

// Project image, or a gradient cover with the title when there is no image.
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
      className="w-full h-full flex items-center justify-center bg-gradient-to-br from-designColor via-[#3b5bdb] to-[#9B51E0]"
    >
      <span className="font-titleFont text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
        {project.title}
      </span>
    </div>
  );

export default Cover;
