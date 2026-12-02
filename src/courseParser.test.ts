import { describe, expect, it } from "vitest";
import { formatHeure } from "./courseParser.js";

describe("formatHeure", () => {
  it("formats 14.3 as 14:30", () => {
    expect(formatHeure(14.3)).toBe("14:30");
  });

  it("formats 13.45 as 13:45", () => {
    expect(formatHeure(13.45)).toBe("13:45");
  });

  it("pads a whole hour: 9 → 09:00", () => {
    expect(formatHeure(9)).toBe("09:00");
  });

  it("returns null when minutes are >= 60 (9.75)", () => {
    expect(formatHeure(9.75)).toBeNull();
  });
});
