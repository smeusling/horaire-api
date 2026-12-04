import { describe, expect, it } from "vitest";
import { parseLinkTextDate } from "./dateUtils.js";

const SUFFIX = " - Temps plein et temps partiel";

const cases: { description: string; input: string; expected: string | null }[] = [
  {
    description: "exam file, day.month",
    input: `20.11.2026 - Horaire Examens session janvier 2027${SUFFIX}`,
    expected: "2026-11-20",
  },
  {
    description: "spring file with &nbsp; in the link text",
    input: `29.04.2026 -&nbsp;Horaire P26${SUFFIX}`,
    expected: "2026-04-29",
  },
  {
    description: "autumn file, day.month",
    input: `01.12.2026 - Horaire A26${SUFFIX}`,
    expected: "2026-12-01",
  },
  {
    description: "inverted month.day is not guessed (month 20 does not exist)",
    input: `11.20.2026 - Horaire Examens session janvier 2027${SUFFIX}`,
    expected: null,
  },
  {
    description: "possible inversion with both numbers <= 12 is read as day.month",
    input: `12.01.2025 - Horaire P26${SUFFIX}`,
    expected: "2025-01-12",
  },
  {
    description: "single-digit day",
    input: `1.12.2026 - Horaire A26${SUFFIX}`,
    expected: "2026-12-01",
  },
  {
    description: "single-digit day and month",
    input: "5.3.2026 - Document divers",
    expected: "2026-03-05",
  },
  {
    description: "February 29 in a leap year",
    input: "29.02.2028 - Document divers",
    expected: "2028-02-29",
  },
  {
    description: "February 31 does not exist",
    input: `31.02.2026 - Horaire P26${SUFFIX}`,
    expected: null,
  },
  {
    description: "February 29 in a non-leap year",
    input: `29.02.2025 - Horaire P26${SUFFIX}`,
    expected: null,
  },
  {
    description: "April 31 does not exist",
    input: "31.04.2026 - Document divers",
    expected: null,
  },
  {
    description: "month 13",
    input: "13.13.2026 - Document divers",
    expected: null,
  },
  {
    description: "day 0",
    input: "00.05.2026 - Document divers",
    expected: null,
  },
  {
    description: "two-digit year",
    input: `01.12.26 - Horaire A26${SUFFIX}`,
    expected: null,
  },
  {
    description: "no date in the link text",
    input: `Horaire A26${SUFFIX}`,
    expected: null,
  },
  {
    description: "empty link text",
    input: "",
    expected: null,
  },
];

describe("parseLinkTextDate", () => {
  it.each(cases)("$description", ({ input, expected }) => {
    expect(parseLinkTextDate(input)).toBe(expected);
  });
});
