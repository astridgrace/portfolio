import React from "react";
import Home from "./Home";
import { LanguageProvider } from "./i18n/LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <div className="w-full min-h-screen font-bodyfont overflow-hidden text-textColor bg-bodyColor">
        <div className="max-w-screen-2xl min-h-screen mx-auto flex justify-center items-center px-4">
          <Home />
        </div>
      </div>
    </LanguageProvider>
  );
}

export default App;
