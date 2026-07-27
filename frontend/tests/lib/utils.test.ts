import { describe, it, expect } from "vitest";
import { formatPrice, formatDate, cn, slugify } from "@/lib/utils";

describe("lib/utils", () => {
  describe("cn", () => {
    it("merges class names", () => {
      expect(cn("px-4", "py-2")).toBe("px-4 py-2");
    });

    it("handles conditional classes", () => {
      expect(cn("base", false && "hidden")).toBe("base");
    });
  });

  describe("formatPrice", () => {
    it("formats price in KES", () => {
      const result = formatPrice(25000);
      expect(result).toContain("25");
      expect(result).toContain("000");
    });

    it("formats zero", () => {
      const result = formatPrice(0);
      expect(result).toContain("0");
    });
  });

  describe("formatDate", () => {
    it("formats a date string", () => {
      const result = formatDate("2024-06-16");
      expect(result).toBeTruthy();
      expect(typeof result).toBe("string");
    });
  });

  describe("slugify", () => {
    it("converts text to slug", () => {
      expect(slugify("Healthy Goat")).toBe("healthy-goat");
    });

    it("removes special characters", () => {
      expect(slugify("Cow @ Farm!")).toBe("cow--farm");
    });
  });
});
