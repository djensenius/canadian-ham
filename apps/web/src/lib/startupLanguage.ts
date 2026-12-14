import type { Language } from "../data/bank";
import { languageForPreferredLocales, navigatorPreferredLocales } from "./languagePreference";

// Mirrors INTERFACE_LANGUAGE_STORAGE_KEY in i18n.ts. The startup fallback reads it
// directly so the full message catalogue stays out of the entry chunk.
export const STARTUP_INTERFACE_LANGUAGE_STORAGE_KEY = "canadian-ham.interface-language";

export const startupLoadingMessages: Readonly<Record<Language, string>> = {
  en: "Loading Canadian Ham…",
  fr: "Chargement de Canadian Ham…",
};

// Picks the language for the brief loading screen shown before the app chunk loads:
// an explicit English/French choice mirrored in localStorage, otherwise the browser
// locales, matching how the app resolves its interface language.
export function startupInterfaceLanguage(
  readStoredLanguage: () => string | null = readLocalStorageLanguage,
  preferredLocales: () => readonly string[] = navigatorPreferredLocales,
): Language {
  let stored: string | null = null;
  try {
    stored = readStoredLanguage();
  } catch {
    stored = null;
  }
  if (stored === "en" || stored === "fr") {
    return stored;
  }
  try {
    return languageForPreferredLocales(preferredLocales());
  } catch {
    return "en";
  }
}

function readLocalStorageLanguage(): string | null {
  return typeof window === "undefined" ? null : window.localStorage.getItem(STARTUP_INTERFACE_LANGUAGE_STORAGE_KEY);
}
