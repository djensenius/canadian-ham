import assert from "node:assert/strict";
import { describe, it } from "vitest";

import { INTERFACE_LANGUAGE_STORAGE_KEY } from "./i18n";
import { STARTUP_INTERFACE_LANGUAGE_STORAGE_KEY, startupInterfaceLanguage, startupLoadingMessages } from "./startupLanguage";

describe("startup loading language", () => {
  it("reads the same storage key as the interface language mirror", () => {
    assert.equal(STARTUP_INTERFACE_LANGUAGE_STORAGE_KEY, INTERFACE_LANGUAGE_STORAGE_KEY);
  });

  it("prefers a stored English or French choice over browser locales", () => {
    assert.equal(startupInterfaceLanguage(() => "fr", () => ["en-CA"]), "fr");
    assert.equal(startupInterfaceLanguage(() => "en", () => ["fr-CA"]), "en");
  });

  it("falls back to browser locales, then English, when no valid choice is stored", () => {
    assert.equal(startupInterfaceLanguage(() => null, () => ["fr-CA", "en-CA"]), "fr");
    assert.equal(startupInterfaceLanguage(() => "system", () => ["de-DE", "en-CA"]), "en");
    assert.equal(startupInterfaceLanguage(() => null, () => []), "en");
  });

  it("survives storage and navigator failures", () => {
    const throwing = () => {
      throw new Error("blocked");
    };
    assert.equal(startupInterfaceLanguage(throwing, () => ["fr-FR"]), "fr");
    assert.equal(startupInterfaceLanguage(throwing, throwing), "en");
  });

  it("matches the Apple loading wording in both languages", () => {
    assert.equal(startupLoadingMessages.en, "Loading Canadian Ham…");
    assert.equal(startupLoadingMessages.fr, "Chargement de Canadian Ham…");
  });
});
