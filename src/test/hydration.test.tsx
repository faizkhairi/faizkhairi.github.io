import { describe, it, expect, vi, afterEach } from "vitest";
import { StrictMode, act } from "react";
import { hydrateRoot } from "react-dom/client";
import App from "@/App";
import { render } from "@/entry-server";

// Guards the prerender: the server markup must hydrate without any recoverable error or
// console error (a mismatch would make React discard the prerendered tree). The browser
// differs from the build machine in two ways that this test reproduces: the clock may be
// in a later year, and a saved dark theme is applied before hydration.
describe("hydration of the prerendered page", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
    document.documentElement.classList.remove("dark");
    localStorage.clear();
  });

  it("hydrates with a later clock and a dark theme, then shows the live year and theme", async () => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const onRecoverableError = vi.fn();

    // Server render happens at build time, so it carries the build year and the light theme.
    const html = render();
    const serverDom = document.createElement("div");
    serverDom.innerHTML = html;
    expect(serverDom.querySelector("footer")?.textContent).toContain(`© ${__BUILD_YEAR__}`);
    expect(serverDom.querySelector("svg.lucide-moon")).not.toBeNull();

    // The visitor's browser: a later year, and a saved dark theme applied by the head script.
    const visitYear = __BUILD_YEAR__ + 3;
    vi.setSystemTime(new Date(visitYear, 5, 1));
    localStorage.setItem("theme", "dark");
    document.documentElement.classList.add("dark");

    const container = document.createElement("div");
    container.id = "root";
    container.innerHTML = html;
    document.body.appendChild(container);

    let root: ReturnType<typeof hydrateRoot> | undefined;
    await act(async () => {
      root = hydrateRoot(
        container,
        <StrictMode>
          <App />
        </StrictMode>,
        { onRecoverableError },
      );
    });

    const recoverable = onRecoverableError.mock.calls.map((c) => String(c[0]?.message ?? c[0]));
    const errors = consoleError.mock.calls.map((c) => c.map(String).join(" "));
    expect({ recoverable, errors }).toEqual({ recoverable: [], errors: [] });

    // After hydration the client values take over.
    expect(container.querySelector("footer")?.textContent).toContain(`© ${visitYear}`);
    expect(container.querySelector("svg.lucide-sun")).not.toBeNull();

    await act(async () => {
      root?.unmount();
    });
    container.remove();
  });
});
