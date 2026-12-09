import React from "react";
import { motion } from "framer-motion";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { BsCloudLightningFill } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import { FiMail, FiSend } from "react-icons/fi";
import CV from "../../assets/CV_Gansonre_Astrid.pdf";
import { bannerImg } from "../../assets/index";
import { useLanguage } from "../../i18n/LanguageContext";

const LINKEDIN_URL =
  "https://www.linkedin.com/in/timbsaganda-grace-astrid-gansonre-91ba97336";

// The typewriter only reads its words once, so it is remounted (with a `key`)
// when the language changes.
const Typewriter = ({ words }) => {
  const [text] = useTypewriter({
    words,
    loop: true,
    typeSpeed: 28,
    deleteSpeed: 18,
    delaySpeed: 1500,
  });
  return (
    <p className="text-base text-designColor tracking-wide flex items-center gap-1 min-h-[1.5rem]">
      {text}
      <Cursor cursorBlinking={false} cursorStyle="|" />
    </p>
  );
};

const NAME = "Astrid Gansonre";

const nameVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } },
};
const letterVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -90 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: "spring", damping: 12, stiffness: 180 },
  },
};

// The name builds itself letter by letter, then keeps a moving colour gradient.
const AnimatedName = () => (
  <motion.h1
    aria-label={NAME}
    className="text-3xl lgl:text-5xl font-titleFont font-bold tracking-tight"
    style={{ perspective: 600 }}
    variants={nameVariants}
    initial="hidden"
    animate="show"
  >
    {NAME.split(" ").map((word, w) => (
      <span key={w} aria-hidden="true" className="inline-block whitespace-nowrap mr-3">
        {word.split("").map((letter, i) => (
          <motion.span
            key={i}
            variants={letterVariants}
            className="inline-block text-gradient-animated"
          >
            {letter}
          </motion.span>
        ))}
      </span>
    ))}
  </motion.h1>
);

const Left = ({ onContact }) => {
  const { lang, t } = useLanguage();

  return (
    <div className="w-full cardSurface z-10 overflow-hidden">
      <div className="flex flex-col lgl:flex-row gap-6 items-center">
        <div className="w-full lgl:w-[48%] relative rounded-2xl overflow-hidden">
          <motion.img
            className="w-full h-full object-cover"
            src={bannerImg}
            fetchpriority="high"
            alt={t.hero.photoAlt}
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bodyColor via-black/40 to-transparent" />
        </div>
        <div className="w-full lgl:w-[52%] flex flex-col gap-4 px-1 lgl:px-2 py-2">
          <div className="flex flex-col gap-3">
            <AnimatedName />
            <Typewriter key={lang} words={t.hero.roles} />
            <p className="text-sm text-textColor/70 leading-6">{t.hero.intro}</p>
            <div className="flex gap-3 mt-1">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-designColor duration-300 cursor-pointer text-xl"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:astridgansonre@gmail.com"
                className="hover:text-designColor duration-300 cursor-pointer text-xl"
                aria-label={t.hero.sendMail}
              >
                <FiMail />
              </a>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={CV}
              target="_blank"
              rel="noreferrer"
              className="flex-1 h-12 rounded-xl bg-designColor text-slate-950 text-sm font-semibold uppercase tracking-wide flex justify-center items-center gap-2 hover:shadow-greenShadow transition"
            >
              {t.hero.downloadCv} <BsCloudLightningFill />
            </a>
            <button
              type="button"
              onClick={onContact}
              className="flex-1 h-12 rounded-xl border border-zinc-700 text-sm font-semibold uppercase tracking-wide flex justify-center items-center gap-2 hover:border-designColor hover:text-designColor transition"
            >
              {t.hero.contact} <FiSend />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Left;
