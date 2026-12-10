import { describe, expect, it } from "vitest";
import { cn, fmtDuration, greeting } from "@/lib/utils";

describe("utils", () => {
  it("cn merges conflicting tailwind classes", () => {
    expect(cn("px-2", false && "hidden", "px-4")).toBe("px-4");
  });

  it("greeting depends on the hour", () => {
    expect(greeting(new Date(2026, 0, 1, 9))).toBe("Good morning");
    expect(greeting(new Date(2026, 0, 1, 14))).toBe("Good afternoon");
    expect(greeting(new Date(2026, 0, 1, 20))).toBe("Good evening");
  });

  it("fmtDuration formats minutes and hours", () => {
    expect(fmtDuration(65)).toBe("1m 05s");
    expect(fmtDuration(3725)).toBe("1h 2m");
  });
});
