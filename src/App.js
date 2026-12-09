import React from "react";
import { MotionConfig } from "framer-motion";
import Home from "./Home";
import { LanguageProvider } from "./i18n/LanguageContext";
import ParticleBackground from "./components/effects/ParticleBackground";
import ScrollProgress from "./components/effects/ScrollProgress";

function App() {
  return (
    <LanguageProvider>
      {/* Animations are toned down for people who ask their device for reduced motion */}
      <MotionConfig reducedMotion="user">
        <div className="w-full min-h-screen font-bodyfont overflow-hidden text-textColor bg-bodyColor">
          <ParticleBackground />
          <ScrollProgress />
          <div className="relative z-10 max-w-screen-2xl min-h-screen mx-auto flex justify-center items-center px-4">
            <Home />
          </div>
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
