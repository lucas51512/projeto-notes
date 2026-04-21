import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ShellApp } from "./routes";
import { AppProviders } from "./providers";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AppProviders>
        <ShellApp />
      </AppProviders>
    </BrowserRouter>
  </StrictMode>,
);
