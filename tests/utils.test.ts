import { formatDate, slugify, priorityScore, parseCSVLine } from "../src/utils";

describe("formatDate", () => {
  it("formats a valid ISO date string", () => {
    const result = formatDate("2024-03-15T10:30:00Z");
    // Timezone-dependent, just check format
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/);
  });

  // 🐛 This test EXPOSES Bug #1 — will throw TypeError
  it("returns a fallback for null or undefined input", () => {
    expect(() => formatDate(undefined as any)).not.toThrow();
    expect(() => formatDate(null as any)).not.toThrow();
    expect(() => formatDate("")).not.toThrow();
  });
});

describe("slugify", () => {
  it("converts text to a URL-friendly slug", () => {
    expect(slugify("Hello World!")).toBe("hello-world");
    expect(slugify("  Multiple   Spaces  ")).toBe("multiple-spaces");
    expect(slugify("Special #$% Characters")).toBe("special-characters");
  });
});

describe("priorityScore", () => {
  it("returns correct scores for known priorities", () => {
    expect(priorityScore("high")).toBe(3);
    expect(priorityScore("medium")).toBe(2);
    expect(priorityScore("low")).toBe(1);
  });

  it("returns 0 for unknown priority", () => {
    expect(priorityScore("critical")).toBe(0);
  });
});

describe("parseCSVLine", () => {
  it("splits a CSV line by commas", () => {
    expect(parseCSVLine("a, b, c")).toEqual(["a", "b", "c"]);
  });
});
