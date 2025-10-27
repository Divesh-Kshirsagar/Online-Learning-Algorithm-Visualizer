"use client";

import { ComingSoon } from "@/components/visualizers/ComingSoon";

export default function KnapsackPage() {
  return (
    <ComingSoon
      title="0/1 Knapsack"
      category="Dynamic Programming"
      description="Optimize item selection to maximize value while staying within weight constraints. A fundamental optimization problem in computer science."
      expectedFeatures={[
        "Interactive 2D DP table visualization",
        "Customizable items with weights and values",
        "Decision visualization (include/exclude item)",
        "Backtracking to find selected items",
        "Space-optimized version with 1D array",
        "Value and weight tracking at each step"
      ]}
    />
  );
}
