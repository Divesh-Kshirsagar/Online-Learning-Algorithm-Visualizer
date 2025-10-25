import { GraphStep, GraphNode, GraphEdge } from "@/types/visualizer";
import { Graph, getNeighbors } from "@/lib/visualizers/graphHelpers";

/**
 * Dijkstra's Shortest Path Algorithm Generator
 * 
 * Time Complexity: O((V + E) log V) with priority queue
 * Space Complexity: O(V) for distances and priority queue
 * 
 * Visualization shows:
 * - Distance updates to each node
 * - Priority queue (shown as sorted list)
 * - Current node being processed
 * - Edge relaxation process
 * - Final shortest path
 */
export function* dijkstraGenerator(
  graph: Graph,
  startNodeId: string,
  targetNodeId: string
): Generator<GraphStep, void, unknown> {
  const { nodes: initialNodes, edges: initialEdges, adjacencyList } = graph;
  const nodes = initialNodes.map((n) => ({ ...n }));
  const edges = initialEdges.map((e) => ({ ...e }));

  // Initialize distances and parent tracking
  const distances = new Map<string, number>();
  const parent = new Map<string, string>();
  const visited = new Set<string>();
  const priorityQueue: { nodeId: string; distance: number }[] = [];

  // Initialize all distances to infinity
  nodes.forEach((node) => {
    distances.set(node.id, Infinity);
    node.distance = Infinity;
  });

  // Set start node distance to 0
  distances.set(startNodeId, 0);
  const startNode = nodes.find((n) => n.id === startNodeId);
  if (startNode) {
    startNode.state = "start";
    startNode.distance = 0;
  }

  // Mark target node
  const targetNode = nodes.find((n) => n.id === targetNodeId);
  if (targetNode) {
    targetNode.state = "end";
  }

  // Add start to priority queue
  priorityQueue.push({ nodeId: startNodeId, distance: 0 });

  yield {
    nodes: nodes.map((n) => ({ ...n })),
    edges: edges.map((e) => ({ ...e })),
    description: `Starting Dijkstra's algorithm from ${startNodeId} to ${targetNodeId}`,
    timestamp: Date.now(),
  };

  while (priorityQueue.length > 0) {
    // Sort priority queue by distance (min-heap behavior)
    priorityQueue.sort((a, b) => a.distance - b.distance);
    
    // Get node with minimum distance
    const current = priorityQueue.shift()!;
    const currentId = current.nodeId;

    // Skip if already visited
    if (visited.has(currentId)) continue;

    visited.add(currentId);
    const currentNode = nodes.find((n) => n.id === currentId);
    const currentDistance = distances.get(currentId)!;

    // Mark current node as visiting
    if (currentNode && currentNode.state !== "start" && currentNode.state !== "end") {
      currentNode.state = "visiting";
    }

    yield {
      nodes: nodes.map((n) => ({ ...n })),
      edges: edges.map((e) => ({ ...e })),
      description: `Processing node ${currentId} (distance: ${currentDistance === Infinity ? '∞' : currentDistance})`,
      timestamp: Date.now(),
    };

    // Check if we reached the target
    if (currentId === targetNodeId) {
      // Reconstruct shortest path
      const path: string[] = [];
      let curr: string | undefined = targetNodeId;
      while (curr !== undefined) {
        path.unshift(curr);
        curr = parent.get(curr);
      }

      // Mark path nodes and edges
      path.forEach((nodeId) => {
        const node = nodes.find((n) => n.id === nodeId);
        if (node) {
          node.state = "path";
        }
      });

      // Mark path edges
      for (let i = 0; i < path.length - 1; i++) {
        const edge = edges.find((e) => e.from === path[i] && e.to === path[i + 1]);
        if (edge) {
          edge.state = "path";
        }
      }

      const totalDistance = distances.get(targetNodeId)!;
      yield {
        nodes: nodes.map((n) => ({ ...n })),
        edges: edges.map((e) => ({ ...e })),
        description: `✓ Shortest path found! Distance: ${totalDistance}, Path: ${path.join(" → ")}`,
        timestamp: Date.now(),
      };
      return;
    }

    // Explore neighbors
    const neighbors = getNeighbors(adjacencyList, currentId);

    for (const neighborId of neighbors) {
      if (visited.has(neighborId)) continue;

      // Find the edge to get its weight
      const edge = edges.find((e) => e.from === currentId && e.to === neighborId);
      if (!edge || edge.weight === undefined) continue;

      const edgeWeight = edge.weight;
      const newDistance = currentDistance + edgeWeight;
      const oldDistance = distances.get(neighborId)!;

      // Mark edge as exploring
      edge.state = "exploring";

      yield {
        nodes: nodes.map((n) => ({ ...n })),
        edges: edges.map((e) => ({ ...e })),
        description: `Checking edge ${currentId} → ${neighborId} (weight: ${edgeWeight})`,
        timestamp: Date.now(),
      };

      // Relaxation: if new path is shorter, update
      if (newDistance < oldDistance) {
        distances.set(neighborId, newDistance);
        parent.set(neighborId, currentId);

        // Update node distance display
        const neighborNode = nodes.find((n) => n.id === neighborId);
        if (neighborNode) {
          neighborNode.distance = newDistance;
        }

        // Add to priority queue
        priorityQueue.push({ nodeId: neighborId, distance: newDistance });

        yield {
          nodes: nodes.map((n) => ({ ...n })),
          edges: edges.map((e) => ({ ...e })),
          description: `✓ Relaxed: ${neighborId} distance updated from ${oldDistance === Infinity ? '∞' : oldDistance} to ${newDistance}`,
          timestamp: Date.now(),
        };

        // Mark edge as visited
        edge.state = "visited";
      } else {
        yield {
          nodes: nodes.map((n) => ({ ...n })),
          edges: edges.map((e) => ({ ...e })),
          description: `✗ No improvement: ${newDistance} ≥ ${oldDistance}`,
          timestamp: Date.now(),
        };

        // Reset edge state
        edge.state = "default";
      }
    }

    // Mark current node as visited
    if (currentNode && currentNode.state !== "start" && currentNode.state !== "end") {
      currentNode.state = "visited";
    }

    yield {
      nodes: nodes.map((n) => ({ ...n })),
      edges: edges.map((e) => ({ ...e })),
      description: `Finished processing ${currentId}`,
      timestamp: Date.now(),
    };
  }

  // Target not reachable
  yield {
    nodes: nodes.map((n) => ({ ...n })),
    edges: edges.map((e) => ({ ...e })),
    description: `No path exists from ${startNodeId} to ${targetNodeId}`,
    timestamp: Date.now(),
  };
}
