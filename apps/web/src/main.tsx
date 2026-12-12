import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";

import { startupInterfaceLanguage, startupLoadingMessages } from "./lib/startupLanguage";
import "./styles.css";

const App = lazy(async () => {
  const module = await import("./App");
  return { default: module.App };
});

const rootElement = document.getElementById("root");
if (rootElement === null) {
  throw new Error("Root element not found");
}

const startupLanguage = startupInterfaceLanguage();

createRoot(rootElement).render(
  <StrictMode>
    <Suspense fallback={<main className="app-loading" aria-busy="true" lang={startupLanguage === "fr" ? "fr-CA" : "en-CA"}>{startupLoadingMessages[startupLanguage]}</main>}>
      <App />
    </Suspense>
  </StrictMode>,
);
