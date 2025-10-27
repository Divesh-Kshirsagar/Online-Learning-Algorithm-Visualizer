"use client";

import { ComingSoon } from "@/components/visualizers/ComingSoon";

export default function PrimsPage() {
  return (
    <ComingSoon
      title="Prim's Algorithm"
      category="Maze Generation Algorithm"
      description="A minimum spanning tree algorithm adapted for maze generation, creating mazes with shorter dead ends and more branching."
      expectedFeatures={[
        "Step-by-step maze generation visualization",
        "Frontier cells highlighting",
        "Adjustable grid size and complexity",
        "Animation of wall removal process",
        "Comparison with other maze generation algorithms",
        "Random vs weighted cell selection"
      ]}
    />
  );
}
