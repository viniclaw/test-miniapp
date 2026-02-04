/**
 * Get color class based on Neynar score
 */
export const getScoreColor = (score: number): string => {
  if (score >= 0.8) return "text-success";
  if (score >= 0.6) return "text-info";
  if (score >= 0.4) return "text-warning";
  return "text-error";
};

/**
 * Get label based on Neynar score
 */
export const getScoreLabel = (score: number): string => {
  if (score >= 0.8) return "Excellent";
  if (score >= 0.6) return "Good";
  if (score >= 0.4) return "Average";
  return "Building";
};
