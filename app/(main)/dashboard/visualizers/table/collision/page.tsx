"use client";

import { ComingSoon } from "@/components/visualizers/ComingSoon";

export default function CollisionPage() {
  return (
    <ComingSoon
      title="Collision Resolution"
      category="Hash Table Technique"
      description="Explore different strategies for handling hash collisions including chaining, linear probing, quadratic probing, and double hashing."
      expectedFeatures={[
        "Side-by-side comparison of collision resolution methods",
        "Separate Chaining with linked lists",
        "Linear Probing with cluster visualization",
        "Quadratic Probing with probe sequence",
        "Double Hashing with secondary hash function",
        "Performance comparison and trade-offs analysis"
      ]}
    />
  );
}
