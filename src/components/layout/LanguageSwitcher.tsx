"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const nextLocale = locale === "es" ? "en" : "es";

  return (
    <button
      className="language-switcher"
      type="button"
      onClick={() => setLocale(nextLocale)}
      aria-label={locale === "es" ? "Cambiar idioma a inglés" : "Switch language to Spanish"}
      title={locale === "es" ? "English" : "Español"}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
      <span>{locale.toUpperCase()}</span>
    </button>
  );
}
