import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { LenisProvider } from "./lib/lenis";
import { LanguageProvider } from "./i18n/LanguageContext";
import { ThemeProvider } from "./theme/ThemeContext";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <LenisProvider>
          <App />
        </LenisProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>
);
