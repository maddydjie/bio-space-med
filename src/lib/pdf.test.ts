import { describe, it, expect } from "vitest";
import { buildCalculationHtml, buildChatHtml } from "@/lib/pdf";
import { computeProtocol, type BioprintingInputs } from "@/lib/bioprinting";

const base: BioprintingInputs = {
  tissueType: "liver",
  viscosity: 0.1,
  printSize: 10,
  nozzleDiameter: 200,
  temperature: 37,
  gravity: 1e-6,
};

describe("buildCalculationHtml", () => {
  it("produces a full HTML document with tissue label and disclaimer", () => {
    const html = buildCalculationHtml(base, computeProtocol(base));
    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("Liver Tissue");
    expect(html).toContain("Bond Number");
    expect(html).toContain("Illustrative research model");
  });
});

describe("buildChatHtml", () => {
  it("labels speakers and includes message content", () => {
    const html = buildChatHtml([
      { role: "user", content: "hi" },
      { role: "assistant", content: "hello" },
    ]);
    expect(html).toContain("You:");
    expect(html).toContain("BioSpaceMed AI:");
    expect(html).toContain("hi");
    expect(html).toContain("hello");
  });

  it("escapes HTML in message content to prevent injection", () => {
    const html = buildChatHtml([{ role: "user", content: "<script>alert(1)</script>" }]);
    expect(html).not.toContain("<script>alert(1)</script>");
    expect(html).toContain("&lt;script&gt;");
  });
});
