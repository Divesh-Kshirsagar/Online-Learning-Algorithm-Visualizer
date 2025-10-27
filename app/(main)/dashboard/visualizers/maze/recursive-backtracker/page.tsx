"use client";

import { ComingSoon } from "@/components/visualizers/ComingSoon";

export default function RecursiveBacktrackerPage() {
  return (
    <ComingSoon
      title="Recursive Backtracker"
      category="Maze Generation Algorithm"
      description="A depth-first search based algorithm that creates mazes with a single solution path and high branching factor."
      expectedFeatures={[
        "Real-time maze generation visualization",
        "Adjustable maze dimensions and cell size",
        "Backtracking animation showing the stack",
        "Customizable generation speed",
        "Path highlighting during generation",
        "Export generated maze patterns"
      ]}
    />
  );
}
