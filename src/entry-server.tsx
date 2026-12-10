import { renderToString } from "react-dom/server";
import App from "./App";
import { profile } from "@/data/portfolio";

export { profile, projects } from "@/data/portfolio";

export const SITE_URL = "https://faizkhairi.github.io/";

// Not in portfolio.ts because the page does not link to it; checked live when added.
const DEVTO_URL = "https://dev.to/faizkhairi";

export function render(): string {
  return renderToString(<App />);
}

// Built from the same data module as the page so the head cannot drift from the body.
export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    url: SITE_URL,
    image: `${SITE_URL}profile.png`,
    sameAs: [profile.github, profile.linkedin, profile.npm, DEVTO_URL],
  };
}
