import { describe, expect, it } from "vitest";
import {
  EPISODE_UNLOCK_COST,
  FREE_EPISODE_COUNT,
  isEpisodeUnlocked,
} from "@/lib/app-store";
import { buildFallbackEpisodes, FALLBACK_DRAMAS } from "@/lib/dramabox.fallback";

describe("DramaBox episode unlock rules", () => {
  it("allows episodes 1 to 5 for free and locks episode 6+ by default", () => {
    const state = { isVip: false, unlockedEpisodes: {} };
    expect(FREE_EPISODE_COUNT).toBe(5);
    expect(EPISODE_UNLOCK_COST).toBe(50);
    expect(isEpisodeUnlocked(state, "42000022481", 0)).toBe(true);
    expect(isEpisodeUnlocked(state, "42000022481", 4)).toBe(true);
    expect(isEpisodeUnlocked(state, "42000022481", 5)).toBe(false);
  });

  it("unlocks a specific episode when purchased with coins", () => {
    const state = { isVip: false, unlockedEpisodes: { "42000022481": [5, 8] } };
    expect(isEpisodeUnlocked(state, "42000022481", 5)).toBe(true);
    expect(isEpisodeUnlocked(state, "42000022481", 6)).toBe(false);
    expect(isEpisodeUnlocked(state, "42000022481", 8)).toBe(true);
  });

  it("unlocks every episode when VIP is active", () => {
    const state = { isVip: true, unlockedEpisodes: {} };
    expect(isEpisodeUnlocked(state, "42000022481", 49)).toBe(true);
  });

  it("provides a French fallback catalog with playable episodes", () => {
    expect(FALLBACK_DRAMAS.length).toBeGreaterThanOrEqual(6);
    const eps = buildFallbackEpisodes("42000022481", 12);
    expect(eps).toHaveLength(12);
    expect(eps[0]?.isFree).toBe(true);
    expect(eps[5]?.isFree).toBe(false);
    expect(eps[0]?.videoUrl).toContain("https://");
  });
});