import { describe, it, expect, vi, afterEach } from "vitest";
import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import App from "@/App";
import { render } from "@/entry-server";

// Guards the prerender: the server markup must hydrate without any recoverable error or
// console error (a mismatch would make React discard the prerendered tree).
describe("hydration of the prerendered page", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("hydrates render() output with no recoverable errors and no console errors", async () => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const onRecoverableError = vi.fn();

    const container = document.createElement("div");
    container.id = "root";
    container.innerHTML = render();
    document.body.appendChild(container);

    let root: ReturnType<typeof hydrateRoot> | undefined;
    await act(async () => {
      root = hydrateRoot(container, <App />, { onRecoverableError });
    });

    const recoverable = onRecoverableError.mock.calls.map((c) => String(c[0]?.message ?? c[0]));
    const errors = consoleError.mock.calls.map((c) => c.map(String).join(" "));
    expect({ recoverable, errors }).toEqual({ recoverable: [], errors: [] });

    await act(async () => {
      root?.unmount();
    });
    container.remove();
  });
});
