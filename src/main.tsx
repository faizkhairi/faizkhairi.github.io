import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { initTheme } from "@/hooks/useTheme";
import "./index.css";
import App from "./App";

initTheme();

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The built page is prerendered, so hydrate it. `vite dev` serves an empty root: render fresh.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
