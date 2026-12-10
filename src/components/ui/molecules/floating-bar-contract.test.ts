import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const source = fs.readFileSync(path.resolve(import.meta.dirname, "FloatingBar.astro"), "utf8");

describe("floating contact actions", () => {
  it("keeps the call action and adds WhatsApp using the same international phone number", () => {
    expect(source).toContain('const phoneHref = `tel:+${phoneRaw}`;');
    expect(source).toContain('const whatsAppHref = `https://wa.me/${phoneRaw}`;');
    expect(source).toContain('href={phoneHref}');
    expect(source).toContain('href={whatsAppHref}');
  });

  it("labels the WhatsApp action and opens it safely in a new tab", () => {
    expect(source).toContain('aria-label={floatingBar.ariaWhatsApp}');
    expect(source).toContain('title={floatingBar.whatsAppLabel}');
    expect(source).toContain('target="_blank"');
    expect(source).toContain('rel="noopener noreferrer"');
    expect(source).toContain('ph-whatsapp-logo');
  });
});
