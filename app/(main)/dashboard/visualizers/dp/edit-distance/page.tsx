"use client";

import { ComingSoon } from "@/components/visualizers/ComingSoon";

export default function EditDistancePage() {
  return (
    <ComingSoon
      title="Edit Distance"
      category="Dynamic Programming"
      description="Calculate the minimum number of operations (insert, delete, replace) needed to transform one string into another using the Levenshtein distance algorithm."
      expectedFeatures={[
        "2D DP table with operation tracking",
        "Visual representation of edit operations",
        "Cost customization for different operations",
        "Optimal transformation sequence",
        "Real-world applications (spell checker, DNA analysis)",
        "Interactive string input and comparison"
      ]}
    />
  );
}
