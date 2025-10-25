import { GraphNode, GraphEdge } from "@/types/visualizer";

export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
  adjacencyList: Map<string, string[]>;
}

/**
 * Generate a sample directed graph
 */
export function generateSampleGraph(
  nodeCount: number = 8,
  width: number = 760,
  height: number = 460
): Graph {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  const adjacencyList = new Map<string, string[]>();

  // Create nodes in a circular layout
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) * 0.35;

  for (let i = 0; i < nodeCount; i++) {
    const angle = (i / nodeCount) * 2 * Math.PI - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);

    nodes.push({
      id: String.fromCharCode(65 + i), // A, B, C, etc.
      x,
      y,
      state: "default",
    });

    adjacencyList.set(String.fromCharCode(65 + i), []);
  }

  // Create edges (more sparse connectivity)
  const edgeConnections = [
    [0, 1], [0, 2], // A -> B, A -> C
    [1, 3], [1, 4], // B -> D, B -> E
    [2, 5], // C -> F
    [3, 6], // D -> G
    [4, 6], [4, 7], // E -> G, E -> H
    [5, 7], // F -> H
    [6, 7], // G -> H
  ];

  edgeConnections.forEach(([from, to]) => {
    if (from < nodeCount && to < nodeCount) {
      const fromId = String.fromCharCode(65 + from);
      const toId = String.fromCharCode(65 + to);

      edges.push({
        from: fromId,
        to: toId,
        state: "default",
      });

      adjacencyList.get(fromId)?.push(toId);
    }
  });

  return { nodes, edges, adjacencyList };
}

/**
 * Generate a weighted graph for Dijkstra's algorithm
 */
export function generateWeightedGraph(
  nodeCount: number = 8,
  width: number = 760,
  height: number = 460
): Graph {
  const graph = generateSampleGraph(nodeCount, width, height);

  // Add random weights to edges
  graph.edges.forEach((edge) => {
    edge.weight = Math.floor(Math.random() * 9) + 1; // 1-10
  });

  return graph;
}

/**
 * Get neighbors of a node
 */
export function getNeighbors(adjacencyList: Map<string, string[]>, nodeId: string): string[] {
  return adjacencyList.get(nodeId) || [];
}
