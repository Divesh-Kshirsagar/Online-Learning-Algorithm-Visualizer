import { GraphStep, GraphNode, GraphEdge } from "@/types/visualizer";
import { Graph, getNeighbors } from "@/lib/visualizers/graphHelpers";

/**
 * Breadth-First Search (BFS) Algorithm Generator
 * 
 * Time Complexity: O(V + E) where V is vertices and E is edges
 * Space Complexity: O(V) for the queue
 * 
 * Visualization shows:
 * - Queue state at each step
 * - Current node being visited
 * - Visited nodes
 * - Exploration of edges
 * - Level-by-level traversal pattern
 */
export function* bfsGenerator(
  graph: Graph,
  startNodeId: string,
  targetNodeId?: string
): Generator<GraphStep, void, unknown> {
  const { nodes: initialNodes, edges: initialEdges, adjacencyList } = graph;
  const nodes = initialNodes.map((n) => ({ ...n }));
  const edges = initialEdges.map((e) => ({ ...e }));

  // Initialize
  const queue: string[] = [startNodeId];
  const visited = new Set<string>();
  const parent = new Map<string, string>(); // Track parent for path reconstruction

  // Mark start node
  const startNode = nodes.find((n) => n.id === startNodeId);
  if (startNode) {
    startNode.state = "start";
  }

  // Mark target node if specified
  if (targetNodeId) {
    const targetNode = nodes.find((n) => n.id === targetNodeId);
    if (targetNode) {
      targetNode.state = "end";
    }
  }

  yield {
    nodes: nodes.map((n) => ({ ...n })),
    edges: edges.map((e) => ({ ...e })),
    queue: [...queue],
    description: `Starting BFS from node ${startNodeId}${targetNodeId ? ` searching for ${targetNodeId}` : ""}`,
    timestamp: Date.now(),
  };

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    
    // Skip if already visited
    if (visited.has(currentId)) continue;

    // Mark as visited
    visited.add(currentId);
    const currentNode = nodes.find((n) => n.id === currentId);
    
    if (currentNode) {
      currentNode.state = currentNode.state === "start" || currentNode.state === "end" 
        ? currentNode.state 
        : "visiting";
    }

    yield {
      nodes: nodes.map((n) => ({ ...n })),
      edges: edges.map((e) => ({ ...e })),
      queue: [...queue],
      description: `Visiting node ${currentId}`,
      timestamp: Date.now(),
    };

    // Check if we found the target
    if (targetNodeId && currentId === targetNodeId) {
      // Reconstruct path from start to target
      const path: string[] = [];
      let current: string | undefined = targetNodeId;
      while (current !== undefined) {
        path.unshift(current);
        current = parent.get(current);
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

      yield {
        nodes: nodes.map((n) => ({ ...n })),
        edges: edges.map((e) => ({ ...e })),
        queue: [...queue],
        description: `✓ Found target ${targetNodeId}! Path: ${path.join(" → ")}`,
        timestamp: Date.now(),
      };
      return;
    }

    // Explore neighbors
    const neighbors = getNeighbors(adjacencyList, currentId);

    for (const neighborId of neighbors) {
      if (!visited.has(neighborId)) {
        // Mark edge as exploring
        const edge = edges.find(
          (e) => e.from === currentId && e.to === neighborId
        );
        if (edge) {
          edge.state = "exploring";
        }

        yield {
          nodes: nodes.map((n) => ({ ...n })),
          edges: edges.map((e) => ({ ...e })),
          queue: [...queue],
          description: `Exploring edge ${currentId} → ${neighborId}`,
          timestamp: Date.now(),
        };

        // Add to queue if not already there
        if (!queue.includes(neighborId)) {
          queue.push(neighborId);
          parent.set(neighborId, currentId); // Track parent for path reconstruction

          yield {
            nodes: nodes.map((n) => ({ ...n })),
            edges: edges.map((e) => ({ ...e })),
            queue: [...queue],
            description: `Added ${neighborId} to queue`,
            timestamp: Date.now(),
          };
        }

        // Mark edge as visited
        if (edge) {
          edge.state = "visited";
        }
      }
    }

    // Mark current node as visited
    if (currentNode && currentNode.state !== "start" && currentNode.state !== "end") {
      currentNode.state = "visited";
    }

    yield {
      nodes: nodes.map((n) => ({ ...n })),
      edges: edges.map((e) => ({ ...e })),
      queue: [...queue],
      description: `Finished visiting ${currentId}. Queue: [${queue.join(", ")}]`,
      timestamp: Date.now(),
    };
  }

  // BFS complete
  yield {
    nodes: nodes.map((n) => ({ ...n })),
    edges: edges.map((e) => ({ ...e })),
    queue: [],
    description: targetNodeId 
      ? `BFS complete. Target ${targetNodeId} not found.`
      : "BFS traversal complete!",
    timestamp: Date.now(),
  };
}
