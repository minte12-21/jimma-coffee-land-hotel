"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { dict } from "./i18n";
import { extra } from "./extra";

const C = createContext();

export function Provider({ children }) {
  const [lang, setLang] = useState("en");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setLang(localStorage.lang === "am" ? "am" : "en");
    setDark(localStorage.dark === "1");
  }, []);

  useEffect(() => {
    localStorage.lang = lang;
    localStorage.dark = dark ? "1" : "0";
    document.documentElement.classList.toggle("dark", dark);
  }, [lang, dark]);

  const t = (k) =>
    (extra[lang] && extra[lang][k]) ||
    (dict[lang] && dict[lang][k]) ||
    extra.en[k] ||
    dict.en[k] ||
    k;

  return (
    <C.Provider value={{ lang, setLang, dark, setDark, t }}>
      {children}
    </C.Provider>
  );
}

export const useApp = () => useContext(C);

export const API = process.env.NEXT_PUBLIC_API_URL || "https://digital-menu-backend-kdum.onrender.com";