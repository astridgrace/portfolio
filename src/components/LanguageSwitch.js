import React from "react";
import { useLanguage } from "../i18n/LanguageContext";

const LanguageSwitch = () => {
  const { lang, t, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.switch.label}
      title={t.switch.label}
      className="flex items-center rounded-full border border-zinc-700 bg-bodyColor p-1 text-xs font-semibold tracking-wide hover:border-designColor transition"
    >
      {["en", "fr"].map((code) => (
        <span
          key={code}
          className={`px-3 py-1 rounded-full uppercase transition ${
            lang === code ? "bg-designColor text-slate-950" : "text-textColor/70"
          }`}
        >
          {code}
        </span>
      ))}
    </button>
  );
};

export default LanguageSwitch;
