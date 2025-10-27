"use client";

import { ComingSoon } from "@/components/visualizers/ComingSoon";

export default function ClimbingStairsPage() {
  return (
    <ComingSoon
      title="Climbing Stairs"
      category="Dynamic Programming"
      description="A classic DP problem demonstrating how to count the number of ways to climb stairs when you can take 1 or 2 steps at a time."
      expectedFeatures={[
        "Visual representation of decision tree",
        "Bottom-up vs Top-down approach comparison",
        "Memoization table visualization",
        "Step-by-step state transition",
        "Space optimization demonstration",
        "Generalization to n steps per move"
      ]}
    />
  );
}
