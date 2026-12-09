import React from "react";
import ResumeTitle from "./ResumeTitle";
import { MdWork } from "react-icons/md";
import { GiGraduateCap } from "react-icons/gi";
import ResumeCard from "./ResumeCard";
import { useLanguage } from "../../i18n/LanguageContext";

// Dates stay here; the texts are in src/i18n/translations.js (same order).
const JOB_DATES = [
  { from: "2026", current: true },
  { from: "2025" },
  { from: "2024 – 2025" },
  { from: "2023" },
];
const SCHOOL_DATES = [{ from: "2022 – 2025" }, { from: "2024" }, { from: "2022" }];

const Education = () => {
  const { t } = useLanguage();
  const r = t.resume;
  const badgeFor = (date, fallback) =>
    date.current ? `${date.from} - ${r.present}` : date.from || fallback;

  return (
    <div className="w-full grid grid-cols-9 px-6">
      <div className="col-span-9 md:col-span-4">
        <ResumeTitle title={r.experience} icon={<MdWork />} />
        {r.jobs.map((job, i) => (
          <ResumeCard
            key={job.title}
            index={i}
            badge={badgeFor(JOB_DATES[i])}
            current={JOB_DATES[i].current}
            title={job.title}
            subTitle={job.company}
            des={job.des}
          />
        ))}
      </div>
      <div className="w-full h-full hidden lgl:flex justify-center items-center">
        <span className="w-[1px] h-full bg-zinc-800 inline-flex"></span>
      </div>
      <div className="col-span-9 md:col-span-4">
        <ResumeTitle title={r.education} icon={<GiGraduateCap />} />
        {r.schools.map((school, i) => (
          <ResumeCard
            key={school.title}
            index={i}
            badge={badgeFor(SCHOOL_DATES[i], school.badge)}
            current={SCHOOL_DATES[i].current}
            title={school.title}
            subTitle={school.place}
            des={school.des}
          />
        ))}
      </div>
    </div>
  );
};

export default Education;
