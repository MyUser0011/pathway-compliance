import { describe, it, expect } from "vitest";
import { subjects, summarise, deadline } from "./incident";

describe("baseline harness", () => {
  it("loads the synthetic register", () => expect(subjects.length).toBe(389));
  it("builds one row per regime", () => expect(summarise().map((i) => i.key)).toEqual(["NG", "IE", "DE", "FR", "GB", "US-CA", "OTHER"]));
  it("returns a deadline string for clock regimes", () => expect(typeof deadline("NG")).toBe("string"));
});
