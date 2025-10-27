"use client";

import { ComingSoon } from "@/components/visualizers/ComingSoon";

export default function CoinChangePage() {
  return (
    <ComingSoon
      title="Coin Change"
      category="Dynamic Programming"
      description="Find the minimum number of coins needed to make a target amount, or count all possible ways to make change."
      expectedFeatures={[
        "Two variants: minimum coins and count ways",
        "DP table visualization with coin denominations",
        "Customizable coin values and target amount",
        "Step-by-step coin selection process",
        "Backtracking to show selected coins",
        "Comparison of different coin systems"
      ]}
    />
  );
}
