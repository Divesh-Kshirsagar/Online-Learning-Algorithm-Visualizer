"use client";

import { ComingSoon } from "@/components/visualizers/ComingSoon";

export default function LCSPage() {
  return (
    <ComingSoon
      title="Longest Common Subsequence"
      category="Dynamic Programming"
      description="Find the longest subsequence common to two sequences, a fundamental algorithm in bioinformatics and text comparison."
      expectedFeatures={[
        "2D DP table with character matching",
        "Highlighted matching characters",
        "Backtracking to reconstruct LCS",
        "Multiple sequence visualization",
        "Step-by-step table filling animation",
        "Practical applications showcase (diff tools, DNA sequencing)"
      ]}
    />
  );
}
