import { useState } from "react";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope } from "react-icons/fa";
import { IoIosPaper } from "react-icons/io";
import { MdWork } from "react-icons/md";
import Left from "./components/home/Left";
import About from "./components/about/About";
import Resume from "./components/resume/Resume";
import Projects from "./components/projects/Projects";
import Contact from "./components/contact/Contact";
import LanguageSwitch from "./components/LanguageSwitch";
import { useLanguage } from "./i18n/LanguageContext";

const TABS = [
  { key: "about", icon: <FaUser />, Component: About },
  { key: "resume", icon: <IoIosPaper />, Component: Resume },
  { key: "projects", icon: <MdWork />, Component: Projects },
  { key: "contact", icon: <FaEnvelope />, Component: Contact },
];

const Home = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("about");

  // Desktop: open the Contact tab. Mobile: every section is on one page, so scroll to it.
  const goToContact = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setActiveTab("contact");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document
        .getElementById("contact-mobile")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const active = TABS.find((tab) => tab.key === activeTab);
  const ActiveComponent = active.Component;

  return (
    <div className="w-full lgl:w-[92%] min-h-[85vh] bg-transparent text-white z-50 flex items-start justify-between py-8">
      {/* ================= Side navigation (desktop) ================= */}
      <nav className="w-20 hidden lgl:flex flex-col gap-3">
        <div className="w-full cardSurface py-6 flex flex-col items-center gap-4">
          {TABS.map(({ key, icon }) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-200 ${
                  isActive
                    ? "bg-designColor/15 text-designColor border border-designColor/40 shadow-greenShadow"
                    : "text-textColor hover:text-white hover:bg-white/5 border border-transparent"
                }`}
                aria-label={t.nav[key]}
                aria-current={isActive ? "page" : undefined}
                title={t.nav[key]}
              >
                {icon}
              </button>
            );
          })}
        </div>
      </nav>

      <div className="w-full lgl:w-[94%] h-full flex flex-col gap-8">
        <div className="w-full min-h-[90vh] cardSurface p-6">
          <div className="w-full flex justify-end mb-4">
            <LanguageSwitch />
          </div>

          {/* ================= Mobile & tablet: all sections on one page ================= */}
          <div className="w-full h-full lgl:hidden bg-transparent rounded-2xl flex flex-col gap-10">
            <Left onContact={goToContact} />
            <About />
            <Resume />
            <Projects />
            <div id="contact-mobile">
              <Contact />
            </div>
          </div>

          {/* ================= Desktop: one tab at a time ================= */}
          <div className="w-full hidden lgl:flex flex-col gap-10 py-4">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-8"
            >
              {activeTab === "about" && <Left onContact={goToContact} />}
              <ActiveComponent />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
