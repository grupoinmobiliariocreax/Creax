"use client";

import { useEffect } from "react";
import { useLanguage } from "./LanguageProvider";

/** Mantiene el título de la pestaña en el idioma activo (Next puede reescribirlo al cargar). */
export default function LocalizedTitle({ es, en }: { es: string; en: string }) {
  const { locale } = useLanguage();

  useEffect(() => {
    const desired = locale === "en" ? en : es;
    const apply = () => {
      if (document.title !== desired) document.title = desired;
    };

    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [locale, es, en]);

  return null;
}
