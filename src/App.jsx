import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import { useTranslation } from "react-i18next";

const App = () => {
  const { t, i18n } = useTranslation();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const changeLang = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors">
      <nav className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-800 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-blue-600 font-bold text-xl">{t("logo")}</span>
          <span className="text-gray-500 text-sm hidden sm:inline dark:text-gray-300">{t("slogan")}</span>
        </div>

        <div className="hidden md:flex items-center gap-6 text-gray-600 dark:text-gray-300">
          <a href="#home" className="hover:text-blue-600">{t("home")}</a>
          <a href="#lost" className="hover:text-blue-600">{t("lostItems")}</a>
          <a href="#found" className="hover:text-blue-600">{t("foundItems")}</a>
          <a href="#report" className="hover:text-blue-600">{t("report")}</a>
        </div>

        <div className="flex items-center gap-3">
          {/* language */}
          <div className="hidden sm:flex gap-2">
            <button onClick={() => changeLang("en")} className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">EN</button>
            <button onClick={() => changeLang("ru")} className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">RU</button>
            <button onClick={() => changeLang("uz")} className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">UZ</button>
          </div>

          {/* theme toggle */}
          <button
            onClick={() => setTheme((p) => (p === "light" ? "dark" : "light"))}
            className="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700"
            aria-label="toggle theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* auth buttons desktop */}
          <div className="hidden md:flex items-center gap-2">
            <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg">{t("login")}</button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">{t("signup")}</button>
          </div>

          {/* burger */}
          <button className="md:hidden px-2 py-1" onClick={() => setMenuOpen((s) => !s)}>
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800 p-4 space-y-3 shadow">
          <a href="#home" onClick={() => setMenuOpen(false)}>{t("home")}</a>
          <a href="#lost" onClick={() => setMenuOpen(false)}>{t("lostItems")}</a>
          <a href="#found" onClick={() => setMenuOpen(false)}>{t("foundItems")}</a>
          <a href="#report" onClick={() => setMenuOpen(false)}>{t("report")}</a>
          <div className="flex gap-2 mt-2">
            <button onClick={() => changeLang("en")} className="px-2 py-1 rounded">EN</button>
            <button onClick={() => changeLang("ru")} className="px-2 py-1 rounded">RU</button>
            <button onClick={() => changeLang("uz")} className="px-2 py-1 rounded">UZ</button>
          </div>
          <div className="flex gap-2 mt-2">
            <button className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg">{t("login")}</button>
            <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg">{t("signup")}</button>
          </div>
        </div>
      )}

      <Header />
    </div>
  );
};

export default App;
