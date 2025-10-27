"use client";

import { ComingSoon } from "@/components/visualizers/ComingSoon";

export default function HashTablePage() {
  return (
    <ComingSoon
      title="Hash Table"
      category="Data Structure Visualizer"
      description="Visualize how hash tables store and retrieve data using hash functions, demonstrating O(1) average-case lookup performance."
      expectedFeatures={[
        "Interactive hash table with customizable size",
        "Multiple hash function options (Division, Multiplication, Universal)",
        "Insert, search, and delete operations",
        "Load factor monitoring and auto-resizing",
        "Collision detection visualization",
        "Performance metrics and statistics"
      ]}
    />
  );
}
