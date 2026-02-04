import { describe, it, expect } from "vitest";

// Score color calculation utility
const getScoreColor = (score: number): string => {
  if (score >= 0.8) return "text-success";
  if (score >= 0.6) return "text-info";
  if (score >= 0.4) return "text-warning";
  return "text-error";
};

const getScoreLabel = (score: number): string => {
  if (score >= 0.8) return "Excellent";
  if (score >= 0.6) return "Good";
  if (score >= 0.4) return "Average";
  return "Building";
};

describe("Score Utilities", () => {
  describe("getScoreColor", () => {
    it("should return text-success for scores 0.8-1.0", () => {
      expect(getScoreColor(0.8)).toBe("text-success");
      expect(getScoreColor(0.9)).toBe("text-success");
      expect(getScoreColor(1.0)).toBe("text-success");
    });

    it("should return text-info for scores 0.6-0.79", () => {
      expect(getScoreColor(0.6)).toBe("text-info");
      expect(getScoreColor(0.7)).toBe("text-info");
      expect(getScoreColor(0.79)).toBe("text-info");
    });

    it("should return text-warning for scores 0.4-0.59", () => {
      expect(getScoreColor(0.4)).toBe("text-warning");
      expect(getScoreColor(0.5)).toBe("text-warning");
      expect(getScoreColor(0.59)).toBe("text-warning");
    });

    it("should return text-error for scores below 0.4", () => {
      expect(getScoreColor(0)).toBe("text-error");
      expect(getScoreColor(0.1)).toBe("text-error");
      expect(getScoreColor(0.39)).toBe("text-error");
    });
  });

  describe("getScoreLabel", () => {
    it("should return Excellent for scores 0.8-1.0", () => {
      expect(getScoreLabel(0.8)).toBe("Excellent");
      expect(getScoreLabel(0.95)).toBe("Excellent");
    });

    it("should return Good for scores 0.6-0.79", () => {
      expect(getScoreLabel(0.6)).toBe("Good");
      expect(getScoreLabel(0.75)).toBe("Good");
    });

    it("should return Average for scores 0.4-0.59", () => {
      expect(getScoreLabel(0.4)).toBe("Average");
      expect(getScoreLabel(0.55)).toBe("Average");
    });

    it("should return Building for scores below 0.4", () => {
      expect(getScoreLabel(0)).toBe("Building");
      expect(getScoreLabel(0.35)).toBe("Building");
    });
  });
});
