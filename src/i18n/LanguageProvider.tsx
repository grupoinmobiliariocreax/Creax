"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Locale = "es" | "en";

const storageKey = "creax-lang";

// Idioma guardado en el navegador. Si no hay almacenamiento (modo privado), vive solo en memoria.
let memoryLocale: Locale = "es";
const listeners = new Set<() => void>();

function readLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === "en" || saved === "es") return saved;
  } catch {
    // Sin acceso a localStorage: se usa el valor en memoria.
  }
  return memoryLocale;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function writeLocale(next: Locale) {
  memoryLocale = next;
  try {
    window.localStorage.setItem(storageKey, next);
  } catch {
    // El cambio solo dura esta visita.
  }
  listeners.forEach((listener) => listener());
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "es",
  setLocale: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  // En el servidor siempre se renderiza en español; en el navegador se aplica el idioma guardado.
  const locale = useSyncExternalStore(subscribe, readLocale, () => "es" as Locale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => writeLocale(next), []);

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/** Devuelve `t(es, en)`: el texto en el idioma activo. */
export function useT() {
  const { locale } = useLanguage();
  return useCallback(<T,>(es: T, en: T): T => (locale === "en" ? en : es), [locale]);
}

/** Traducción parcial de un dato: solo los campos de texto que cambian en inglés. */
export type Translation<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? (Translation<U> | undefined)[]
    : T extends object
      ? { [K in keyof T]?: Translation<T[K]> }
      : never;

function mergeTranslation(base: unknown, overlay: unknown): unknown {
  if (overlay === undefined || overlay === null) return base;
  if (typeof base === "string") return typeof overlay === "string" ? overlay : base;
  if (Array.isArray(base)) {
    const items = overlay as unknown[];
    return base.map((item, index) => mergeTranslation(item, items[index]));
  }
  if (base && typeof base === "object") {
    const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [key, value] of Object.entries(overlay as Record<string, unknown>)) {
      result[key] = mergeTranslation(result[key], value);
    }
    return result;
  }
  return base;
}

/** Aplica la traducción inglesa sobre el dato en español cuando el idioma activo es inglés. */
export function useLocalized<T>(base: T, english: Translation<T>): T {
  const { locale } = useLanguage();
  return useMemo(
    () => (locale === "en" ? (mergeTranslation(base, english) as T) : base),
    [base, english, locale],
  );
}
