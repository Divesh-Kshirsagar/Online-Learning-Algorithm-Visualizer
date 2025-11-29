/**
 * Graph Algorithm Metadata
 *
 * Centralized metadata for all graph algorithms.
 * Used by visualizer pages and AlgorithmInfoCard component.
 */

import { AlgorithmMetadata } from "@/types/algorithm-metadata";

export const bfsMetadata: AlgorithmMetadata = {
  id: "bfs",
  name: "Breadth-First Search (BFS)",
  slug: "bfs",
  category: "graph",
  description:
    "A graph traversal algorithm that explores all vertices at the current depth before moving to vertices at the next depth level.",
  difficulty: "intermediate",
  complexity: {
    time: {
      best: "O(V + E)",
      average: "O(V + E)",
      worst: "O(V + E)",
    },
    space: "O(V)",
  },
  characteristics: [
    "Level-by-level exploration",
    "Uses queue (FIFO) data structure",
    "Finds shortest path in unweighted graphs",
    "Complete algorithm (finds solution if exists)",
    "Explores all neighbors before going deeper",
  ],
  useCases: [
    "Shortest path in unweighted graphs",
    "Social network connections (degrees of separation)",
    "Web crawlers",
    "GPS navigation systems",
    "Finding connected components",
    "Peer-to-peer networks",
  ],
  howItWorks: [
    "Start at source node, add to queue",
    "While queue is not empty:",
    "  - Dequeue front node",
    "  - Visit node if not visited",
    "  - Add all unvisited neighbors to queue",
    "Continue until target found or queue empty",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/graph/bfs",
};

export const dfsMetadata: AlgorithmMetadata = {
  id: "dfs",
  name: "Depth-First Search (DFS)",
  slug: "dfs",
  category: "graph",
  description:
    "A graph traversal algorithm that explores as far as possible along each branch before backtracking.",
  difficulty: "intermediate",
  complexity: {
    time: {
      best: "O(V + E)",
      average: "O(V + E)",
      worst: "O(V + E)",
    },
    space: "O(V)",
  },
  characteristics: [
    "Deep exploration before backtracking",
    "Uses stack (LIFO) data structure",
    "Can be implemented recursively or iteratively",
    "Memory efficient for deep graphs",
    "Does NOT guarantee shortest path",
  ],
  useCases: [
    "Cycle detection in graphs",
    "Topological sorting",
    "Solving mazes and puzzles",
    "Finding strongly connected components",
    "Path finding (not necessarily shortest)",
    "Game AI (decision trees)",
  ],
  howItWorks: [
    "Start at source node, push to stack",
    "While stack is not empty:",
    "  - Pop top node",
    "  - Visit node if not visited",
    "  - Push all unvisited neighbors to stack",
    "Continue until target found or stack empty",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/graph/dfs",
};

export const dijkstraMetadata: AlgorithmMetadata = {
  id: "dijkstra",
  name: "Dijkstra's Algorithm",
  slug: "dijkstra",
  category: "graph",
  description:
    "A shortest path algorithm for weighted graphs that finds the minimum distance from a source node to all other nodes.",
  difficulty: "advanced",
  complexity: {
    time: {
      best: "O((V + E) log V)",
      average: "O((V + E) log V)",
      worst: "O((V + E) log V)",
    },
    space: "O(V)",
  },
  characteristics: [
    "Greedy algorithm",
    "Uses priority queue (min-heap)",
    "Finds shortest path in weighted graphs",
    "Only works with non-negative edge weights",
    "Single-source shortest path algorithm",
  ],
  useCases: [
    "GPS and navigation systems",
    "Network routing protocols (OSPF)",
    "Social network analysis",
    "Airline route optimization",
    "Robotics path planning",
    "Telephone network routing",
  ],
  howItWorks: [
    "Initialize distances: source = 0, others = infinity",
    "Add source to priority queue",
    "While priority queue is not empty:",
    "  - Extract node with minimum distance",
    "  - For each neighbor, calculate tentative distance",
    "  - If shorter path found, update distance and add to queue",
    "Continue until all nodes processed",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/graph/dijkstra",
};

/**
 * All graph algorithm metadata
 */
export const graphAlgorithms: AlgorithmMetadata[] = [
  bfsMetadata,
  dfsMetadata,
  dijkstraMetadata,
];
