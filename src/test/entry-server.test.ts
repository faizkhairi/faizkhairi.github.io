import { describe, it, expect } from "vitest";
import { render, jsonLd } from "@/entry-server";
import { profile, projects } from "@/data/portfolio";

describe("entry-server render()", () => {
  const text = new DOMParser().parseFromString(`<div id="root">${render()}</div>`, "text/html").body
    .textContent;

  it("includes the name and title", () => {
    expect(text).toContain(profile.name);
    expect(text).toContain(profile.title);
  });

  it("includes every project title", () => {
    for (const { title } of projects) {
      expect(text).toContain(title);
    }
  });
});

describe("entry-server jsonLd()", () => {
  it("is a Person built from the data module", () => {
    const ld = jsonLd();
    expect(ld["@type"]).toBe("Person");
    expect(ld.name).toBe(profile.name);
    expect(ld.jobTitle).toBe(profile.title);
  });

  it("sameAs equals the data links plus dev.to", () => {
    expect(jsonLd().sameAs).toEqual([
      profile.github,
      profile.linkedin,
      profile.npm,
      "https://dev.to/faizkhairi",
    ]);
  });
});
