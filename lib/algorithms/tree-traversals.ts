import { TreeStep, TreeNode, TreeEdge } from "@/types/tree";
import { calculateTreeLayout } from "@/lib/visualizers/treeHelpers";

/**
 * In-Order Traversal Generator (Left -> Root -> Right)
 * 
 * Time Complexity: O(n) - visits each node once
 * Space Complexity: O(h) for recursion stack
 * 
 * For BST, in-order traversal gives sorted order
 */
export function* inOrderTraversalGenerator(
  initialNodes: TreeNode[],
  initialEdges: TreeEdge[],
  initialRoot: string | undefined,
  width: number = 760,
  height: number = 460
): Generator<TreeStep, void, unknown> {
  const nodes = initialNodes.map(n => ({ ...n }));
  const edges = initialEdges.map(e => ({ ...e }));
  const root = initialRoot;
  const visitOrder: number[] = [];

  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: "In-Order Traversal: Left → Root → Right",
    timestamp: Date.now(),
  };

  if (!root) {
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: "Tree is empty",
      timestamp: Date.now(),
    };
    return;
  }

  // Recursive in-order traversal
  yield* inOrderHelper(root, nodes, edges, visitOrder, width, height);

  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: `✓ In-Order Traversal Complete: [${visitOrder.join(", ")}]`,
    timestamp: Date.now(),
  };
}

function* inOrderHelper(
  nodeId: string,
  nodes: TreeNode[],
  edges: TreeEdge[],
  visitOrder: number[],
  width: number,
  height: number
): Generator<TreeStep, void, unknown> {
  const node = nodes.find(n => n.id === nodeId);
  if (!node) return;

  const root = nodes.find(n => !edges.some(e => e.to === n.id))?.id;

  // Mark current node as visiting
  node.state = "visiting";
  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: `Visiting node ${node.value}`,
    timestamp: Date.now(),
  };

  // Traverse left subtree
  const leftEdge = edges.find(e => e.from === nodeId && e.type === "left");
  if (leftEdge) {
    leftEdge.state = "highlighted";
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: `Going to LEFT child of ${node.value}`,
      timestamp: Date.now(),
    };
    leftEdge.state = "default";
    yield* inOrderHelper(leftEdge.to, nodes, edges, visitOrder, width, height);
  }

  // Process current node
  node.state = "found";
  visitOrder.push(node.value);
  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: `Processing node ${node.value}. Order so far: [${visitOrder.join(", ")}]`,
    timestamp: Date.now(),
  };

  node.state = "visited";

  // Traverse right subtree
  const rightEdge = edges.find(e => e.from === nodeId && e.type === "right");
  if (rightEdge) {
    rightEdge.state = "highlighted";
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: `Going to RIGHT child of ${node.value}`,
      timestamp: Date.now(),
    };
    rightEdge.state = "default";
    yield* inOrderHelper(rightEdge.to, nodes, edges, visitOrder, width, height);
  }
}

/**
 * Pre-Order Traversal Generator (Root -> Left -> Right)
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 * 
 * Used to create copy of tree, prefix expression evaluation
 */
export function* preOrderTraversalGenerator(
  initialNodes: TreeNode[],
  initialEdges: TreeEdge[],
  initialRoot: string | undefined,
  width: number = 760,
  height: number = 460
): Generator<TreeStep, void, unknown> {
  const nodes = initialNodes.map(n => ({ ...n }));
  const edges = initialEdges.map(e => ({ ...e }));
  const root = initialRoot;
  const visitOrder: number[] = [];

  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: "Pre-Order Traversal: Root → Left → Right",
    timestamp: Date.now(),
  };

  if (!root) {
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: "Tree is empty",
      timestamp: Date.now(),
    };
    return;
  }

  yield* preOrderHelper(root, nodes, edges, visitOrder, width, height);

  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: `✓ Pre-Order Traversal Complete: [${visitOrder.join(", ")}]`,
    timestamp: Date.now(),
  };
}

function* preOrderHelper(
  nodeId: string,
  nodes: TreeNode[],
  edges: TreeEdge[],
  visitOrder: number[],
  width: number,
  height: number
): Generator<TreeStep, void, unknown> {
  const node = nodes.find(n => n.id === nodeId);
  if (!node) return;

  const root = nodes.find(n => !edges.some(e => e.to === n.id))?.id;

  // Process current node FIRST
  node.state = "found";
  visitOrder.push(node.value);
  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: `Processing node ${node.value}. Order so far: [${visitOrder.join(", ")}]`,
    timestamp: Date.now(),
  };

  node.state = "visited";

  // Traverse left subtree
  const leftEdge = edges.find(e => e.from === nodeId && e.type === "left");
  if (leftEdge) {
    leftEdge.state = "highlighted";
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: `Going to LEFT child of ${node.value}`,
      timestamp: Date.now(),
    };
    leftEdge.state = "default";
    yield* preOrderHelper(leftEdge.to, nodes, edges, visitOrder, width, height);
  }

  // Traverse right subtree
  const rightEdge = edges.find(e => e.from === nodeId && e.type === "right");
  if (rightEdge) {
    rightEdge.state = "highlighted";
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: `Going to RIGHT child of ${node.value}`,
      timestamp: Date.now(),
    };
    rightEdge.state = "default";
    yield* preOrderHelper(rightEdge.to, nodes, edges, visitOrder, width, height);
  }
}

/**
 * Post-Order Traversal Generator (Left -> Right -> Root)
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 * 
 * Used for tree deletion, postfix expression evaluation
 */
export function* postOrderTraversalGenerator(
  initialNodes: TreeNode[],
  initialEdges: TreeEdge[],
  initialRoot: string | undefined,
  width: number = 760,
  height: number = 460
): Generator<TreeStep, void, unknown> {
  const nodes = initialNodes.map(n => ({ ...n }));
  const edges = initialEdges.map(e => ({ ...e }));
  const root = initialRoot;
  const visitOrder: number[] = [];

  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: "Post-Order Traversal: Left → Right → Root",
    timestamp: Date.now(),
  };

  if (!root) {
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: "Tree is empty",
      timestamp: Date.now(),
    };
    return;
  }

  yield* postOrderHelper(root, nodes, edges, visitOrder, width, height);

  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: `✓ Post-Order Traversal Complete: [${visitOrder.join(", ")}]`,
    timestamp: Date.now(),
  };
}

function* postOrderHelper(
  nodeId: string,
  nodes: TreeNode[],
  edges: TreeEdge[],
  visitOrder: number[],
  width: number,
  height: number
): Generator<TreeStep, void, unknown> {
  const node = nodes.find(n => n.id === nodeId);
  if (!node) return;

  const root = nodes.find(n => !edges.some(e => e.to === n.id))?.id;

  node.state = "visiting";
  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: `Visiting node ${node.value}`,
    timestamp: Date.now(),
  };

  // Traverse left subtree
  const leftEdge = edges.find(e => e.from === nodeId && e.type === "left");
  if (leftEdge) {
    leftEdge.state = "highlighted";
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: `Going to LEFT child of ${node.value}`,
      timestamp: Date.now(),
    };
    leftEdge.state = "default";
    yield* postOrderHelper(leftEdge.to, nodes, edges, visitOrder, width, height);
  }

  // Traverse right subtree
  const rightEdge = edges.find(e => e.from === nodeId && e.type === "right");
  if (rightEdge) {
    rightEdge.state = "highlighted";
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: `Going to RIGHT child of ${node.value}`,
      timestamp: Date.now(),
    };
    rightEdge.state = "default";
    yield* postOrderHelper(rightEdge.to, nodes, edges, visitOrder, width, height);
  }

  // Process current node LAST
  node.state = "found";
  visitOrder.push(node.value);
  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: `Processing node ${node.value}. Order so far: [${visitOrder.join(", ")}]`,
    timestamp: Date.now(),
  };

  node.state = "visited";
}

/**
 * Level-Order Traversal Generator (Breadth-First)
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(w) where w is max width
 * 
 * Uses queue, visits tree level by level
 */
export function* levelOrderTraversalGenerator(
  initialNodes: TreeNode[],
  initialEdges: TreeEdge[],
  initialRoot: string | undefined,
  width: number = 760,
  height: number = 460
): Generator<TreeStep, void, unknown> {
  const nodes = initialNodes.map(n => ({ ...n }));
  const edges = initialEdges.map(e => ({ ...e }));
  const root = initialRoot;
  const visitOrder: number[] = [];

  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: "Level-Order Traversal: Level by Level (BFS)",
    timestamp: Date.now(),
  };

  if (!root) {
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: "Tree is empty",
      timestamp: Date.now(),
    };
    return;
  }

  const queue: string[] = [root];

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    const current = nodes.find(n => n.id === currentId);
    if (!current) continue;

    // Mark as visiting
    current.state = "visiting";
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: `Visiting node ${current.value} (Queue: [${queue.map(id => nodes.find(n => n.id === id)?.value).join(", ")}])`,
      timestamp: Date.now(),
    };

    // Process current node
    current.state = "found";
    visitOrder.push(current.value);
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      description: `Processing node ${current.value}. Order so far: [${visitOrder.join(", ")}]`,
      timestamp: Date.now(),
    };

    current.state = "visited";

    // Add children to queue
    const leftEdge = edges.find(e => e.from === currentId && e.type === "left");
    const rightEdge = edges.find(e => e.from === currentId && e.type === "right");

    if (leftEdge) {
      queue.push(leftEdge.to);
      leftEdge.state = "highlighted";
      yield {
        nodes: calculateTreeLayout(nodes, edges, root, width, height),
        edges: edges.map(e => ({ ...e })),
        root,
        description: `Added LEFT child to queue`,
        timestamp: Date.now(),
      };
      leftEdge.state = "default";
    }

    if (rightEdge) {
      queue.push(rightEdge.to);
      rightEdge.state = "highlighted";
      yield {
        nodes: calculateTreeLayout(nodes, edges, root, width, height),
        edges: edges.map(e => ({ ...e })),
        root,
        description: `Added RIGHT child to queue`,
        timestamp: Date.now(),
      };
      rightEdge.state = "default";
    }
  }

  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    description: `✓ Level-Order Traversal Complete: [${visitOrder.join(", ")}]`,
    timestamp: Date.now(),
  };
}
