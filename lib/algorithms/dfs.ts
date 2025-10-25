import { GraphStep, GraphNode, GraphEdge } from "@/types/visualizer";
import { Graph, getNeighbors } from "@/lib/visualizers/graphHelpers";

/**
 * Depth-First Search (DFS) Algorithm Generator
 * 
 * Time Complexity: O(V + E) where V is vertices and E is edges
 * Space Complexity: O(V) for the stack
 * 
 * Visualization shows:
 * - Stack state at each step
 * - Current node being visited
 * - Visited nodes
 * - Exploration of edges
 * - Deep exploration before backtracking pattern
 */
export function* dfsGenerator(
  graph: Graph,
  startNodeId: string,
  targetNodeId?: string
): Generator<GraphStep, void, unknown> {
  const { nodes: initialNodes, edges: initialEdges, adjacencyList } = graph;
  const nodes = initialNodes.map((n) => ({ ...n }));
  const edges = initialEdges.map((e) => ({ ...e }));

  // Initialize
  const stack: string[] = [startNodeId];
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
    stack: [...stack],
    description: `Starting DFS from node ${startNodeId}${targetNodeId ? ` searching for ${targetNodeId}` : ""}`,
    timestamp: Date.now(),
  };

  while (stack.length > 0) {
    const currentId = stack.pop()!;
    
    // Skip if already visited
    if (visited.has(currentId)) {
      yield {
        nodes: nodes.map((n) => ({ ...n })),
        edges: edges.map((e) => ({ ...e })),
        stack: [...stack],
        description: `Node ${currentId} already visited, backtracking`,
        timestamp: Date.now(),
      };
      continue;
    }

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
      stack: [...stack],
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
        stack: [...stack],
        description: `✓ Found target ${targetNodeId}! Path: ${path.join(" → ")}`,
        timestamp: Date.now(),
      };
      return;
    }

    // Explore neighbors (in reverse order so we visit them in original order from stack)
    const neighbors = getNeighbors(adjacencyList, currentId);
    const unvisitedNeighbors = neighbors.filter(n => !visited.has(n));

    if (unvisitedNeighbors.length === 0) {
      yield {
        nodes: nodes.map((n) => ({ ...n })),
        edges: edges.map((e) => ({ ...e })),
        stack: [...stack],
        description: `No unvisited neighbors for ${currentId}, backtracking`,
        timestamp: Date.now(),
      };
    }

    // Add neighbors to stack in reverse order (LIFO)
    for (let i = neighbors.length - 1; i >= 0; i--) {
      const neighborId = neighbors[i];
      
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
          stack: [...stack],
          description: `Exploring edge ${currentId} → ${neighborId}`,
          timestamp: Date.now(),
        };

        // Add to stack if not already there
        if (!stack.includes(neighborId)) {
          stack.push(neighborId);
          parent.set(neighborId, currentId); // Track parent for path reconstruction

          yield {
            nodes: nodes.map((n) => ({ ...n })),
            edges: edges.map((e) => ({ ...e })),
            stack: [...stack],
            description: `Pushed ${neighborId} onto stack`,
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
      stack: [...stack],
      description: `Finished visiting ${currentId}. Stack: [${stack.join(", ")}]`,
      timestamp: Date.now(),
    };
  }

  // DFS complete
  yield {
    nodes: nodes.map((n) => ({ ...n })),
    edges: edges.map((e) => ({ ...e })),
    stack: [],
    description: targetNodeId 
      ? `DFS complete. Target ${targetNodeId} not found.`
      : "DFS traversal complete!",
    timestamp: Date.now(),
  };
}
