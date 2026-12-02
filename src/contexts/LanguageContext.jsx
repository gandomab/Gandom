import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext();

const translations = {
  EN: {
    home: "Home",
    dishes: "Dishes",
    aboutUs: "About Us",
    gym: "Gym",
    events: "Events",
    subscription: "Subscription",
  },
  SV: {
    home: "Hem",
    dishes: "Rätter",
    aboutUs: "Om oss",
    gym: "Gym",
    events: "Evenemang",
    subscription: "Prenumeration",
  },
};

const getInitialLang = () => {
  if (typeof document === "undefined") return "EN";
  return document.cookie.includes("googtrans=/en/sv") ? "SV" : "EN";
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(getInitialLang);

  const setLang = (newLang) => {
    setLangState(newLang);
    const targetLang = newLang === "SV" ? "sv" : "en";

    if (targetLang === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=${window.location.hostname}; path=/;`;
    } else {
      document.cookie = `googtrans=/en/${targetLang}; path=/`;
      document.cookie = `googtrans=/en/${targetLang}; domain=${window.location.hostname}; path=/`;
    }

    const selectEl = document.querySelector(".goog-te-combo");
    if (selectEl) {
      selectEl.value = targetLang;
      selectEl.dispatchEvent(new Event("change"));
    } else {
      window.location.reload();
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
  }, [lang]);

  const t = translations[lang] || translations.EN;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
