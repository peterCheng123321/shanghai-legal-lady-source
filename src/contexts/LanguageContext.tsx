import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "cn" | "en";

interface LangCtx {
  lang: Lang;
  toggle: () => void;
}

const LanguageContext = createContext<LangCtx>({ lang: "cn", toggle: () => {} });

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("cn");
  return (
    <LanguageContext.Provider value={{ lang, toggle: () => setLang((l) => (l === "cn" ? "en" : "cn")) }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
