import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const contactBlock = fs.readFileSync(path.resolve(import.meta.dirname, "contact/ContactSplitBlock.astro"), "utf8");
const contactMap = fs.readFileSync(path.resolve(import.meta.dirname, "../ui/molecules/GoogleMapFrame.astro"), "utf8");

describe("global contact architecture", () => {
  it("composes contact details and optional maps without a submission form", () => {
    expect(contactBlock).toContain('import GoogleMapFrame from "@components/ui/molecules/GoogleMapFrame.astro"');
    expect(contactBlock).toContain('import ContactDetails from "@components/ui/molecules/ContactDetails.astro"');
    expect(contactBlock).not.toContain("ContactForm");
    expect(contactBlock).not.toContain("<form");
    expect(contactBlock).not.toContain("<iframe");
    expect(contactBlock).not.toContain("<script is:inline");
    expect(contactBlock).toContain("tel:${phone.replace");
    expect(contactBlock).toContain("mailto:${email}");
    expect(contactMap).toContain('data-map-iframe');
  });
});
