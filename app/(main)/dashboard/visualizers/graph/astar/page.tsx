"use client";

import { ComingSoon } from "@/components/visualizers/ComingSoon";

export default function AStarPage() {
  return (
    <ComingSoon
      title="A* Pathfinding"
      category="Graph Algorithm"
      description="An intelligent pathfinding algorithm that uses heuristics to find the shortest path between two points efficiently."
      expectedFeatures={[
        "Interactive grid-based visualization",
        "Customizable heuristic functions (Manhattan, Euclidean, Diagonal)",
        "Step-by-step path exploration with open and closed sets",
        "Obstacle placement and maze generation",
        "Cost visualization (g-cost, h-cost, f-cost)",
        "Comparison with Dijkstra's algorithm"
      ]}
    />
  );
}
