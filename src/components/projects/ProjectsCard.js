import React from "react";
import { FiExternalLink } from "react-icons/fi";

const ProjectsCard = ({ image, imageAlt, title, category, description, tech, link }) => {
  const picture = (
    <div className="w-full h-52 md:h-60 xl:h-64 mb-4 overflow-hidden relative group rounded-2xl bg-[#0c1018] border border-zinc-800/60">
      <img
        className="w-full h-full object-cover scale-100 group-hover:scale-105 duration-300 rounded-2xl"
        src={image}
        alt={imageAlt}
        loading="lazy"
      />
      <div className="w-full h-full absolute top-0 left-0 bg-gradient-to-b from-black/25 to-black/10 group-hover:bg-designColor/15 transition"></div>
    </div>
  );

  return (
    <div className="w-full py-6 flex flex-col justify-center items-center text-center border-b border-b-zinc-800/70">
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" className="w-full">
          {picture}
        </a>
      ) : (
        picture
      )}
      <h3 className="font-titleFont text-lg font-semibold text-textColor flex items-center gap-2">
        {title}
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={title}
            className="text-designColor text-base"
          >
            <FiExternalLink />
          </a>
        )}
      </h3>
      <p className="text-sm text-textColor/70">{category}</p>
      {description && (
        <p className="text-sm text-textColor/80 leading-6 mt-2 max-w-md">{description}</p>
      )}
      {tech && tech.length > 0 && (
        <ul className="flex flex-wrap justify-center gap-2 mt-3">
          {tech.map((item) => (
            <li
              key={item}
              className="text-xs px-2.5 py-1 rounded-full border border-designColor/40 text-designColor bg-designColor/10"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProjectsCard;
