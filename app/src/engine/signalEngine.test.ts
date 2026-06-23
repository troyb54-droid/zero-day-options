import { describe, it, expect } from "vitest";
import {
  RuleEngine,
  signalFromHitRate,
  TRIGGER_THRESHOLD,
} from "./signalEngine";
import { FixtureDataSource, type MarketDataSource, type HistoricalDay } from "./dataSource";
import { DEFAULT_SETTINGS } from "../db/defaults";
import type { IndexCode } from "../types";

const settings = { ...DEFAULT_SETTINGS };

describe("signalFromHitRate thresholds (BRIEF §4)", () => {
  it("maps > 80% to green", () => {
    expect(signalFromHitRate(0.81)).toBe("green");
    expect(signalFromHitRate(0.95)).toBe("green");
  });
  it("maps 60–80% to yellow (inclusive of 60%, exclusive at 80%)", () => {
    expect(signalFromHitRate(0.8)).toBe("yellow");
    expect(signalFromHitRate(0.6)).toBe("yellow");
    expect(signalFromHitRate(0.7)).toBe("yellow");
  });
  it("maps < 60% to red", () => {
    expect(signalFromHitRate(0.59)).toBe("red");
    expect(signalFromHitRate(0.2)).toBe("red");
  });
});

// A controllable data source for deterministic engine assertions.
class StubSource implements MarketDataSource {
  readonly name = "stub";
  constructor(
    private snapshot: number,
    private history: HistoricalDay[],
  ) {}
  async getIntradaySnapshot(): Promise<number> {
    return this.snapshot;
  }
  async getTriggerHistory(): Promise<HistoricalDay[]> {
    return this.history;
  }
  async getOptionQuote(): Promise<number> {
    return 1;
  }
}

function makeHistory(n: number, wins: number, winMag = 2.0): HistoricalDay[] {
  const out: HistoricalDay[] = [];
  for (let i = 0; i < n; i++) {
    out.push({
      date: `2015-01-${String((i % 27) + 1).padStart(2, "0")}`,
      intradayPct: -1.5,
      nextDayClosePct: i < wins ? winMag : -1.0,
    });
  }
  return out;
}

describe("RuleEngine.computeSetup", () => {
  it("returns null when the index is down ≤ 1.0% at the snapshot (watching)", async () => {
    const eng = new RuleEngine(new StubSource(TRIGGER_THRESHOLD + 0.1, makeHistory(50, 40)));
    const setup = await eng.computeSetup("2026-06-23", "NDX", settings);
    expect(setup).toBeNull();
  });

  it("triggers and computes a green verdict for a high-hit-rate cohort", async () => {
    const eng = new RuleEngine(new StubSource(-1.24, makeHistory(57, 48))); // 84%
    const setup = await eng.computeSetup("2026-06-23", "NDX", settings);
    expect(setup).not.toBeNull();
    expect(setup!.signal).toBe("green");
    expect(setup!.verdict).toBe("TAKE THE TRADE");
    expect(setup!.cohort.n).toBe(57);
    expect(setup!.recommendation).not.toBeNull();
  });

  it("yields a yellow verdict with half-size recommendation for a mid cohort", async () => {
    const eng = new RuleEngine(new StubSource(-1.1, makeHistory(40, 28))); // 70%
    const setup = await eng.computeSetup("2026-06-23", "SPX", settings);
    expect(setup!.signal).toBe("yellow");
    expect(setup!.recommendation!.sizeMultiplier).toBe(0.5);
  });

  it("yields a red verdict with no recommendation for a weak cohort", async () => {
    const eng = new RuleEngine(new StubSource(-1.42, makeHistory(29, 12))); // 41%
    const setup = await eng.computeSetup("2026-06-23", "RUT", settings);
    expect(setup!.signal).toBe("red");
    expect(setup!.recommendation).toBeNull();
  });
});

describe("Fixture cohorts land on the wireframe's representative verdicts", () => {
  const cases: Array<[IndexCode, string]> = [
    ["NDX", "green"],
    ["SPX", "yellow"],
    ["RUT", "red"],
  ];
  for (const [index, expected] of cases) {
    it(`${index} → ${expected}`, async () => {
      const eng = new RuleEngine(new FixtureDataSource());
      const setup = await eng.computeSetup("2026-06-23", index, settings);
      expect(setup).not.toBeNull();
      expect(setup!.signal).toBe(expected);
    });
  }

  it("DJI does not trigger in fixture mode (watching)", async () => {
    const eng = new RuleEngine(new FixtureDataSource());
    const setup = await eng.computeSetup("2026-06-23", "DJI", settings);
    expect(setup).toBeNull();
  });
});
