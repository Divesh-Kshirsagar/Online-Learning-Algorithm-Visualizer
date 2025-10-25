import { TreeStep, TreeNode, TreeEdge } from "@/types/tree";
import { calculateTreeLayout } from "@/lib/visualizers/treeHelpers";

/**
 * Binary Search Tree Insertion Generator
 * 
 * Time Complexity: O(h) where h is height (O(log n) balanced, O(n) worst case)
 * Space Complexity: O(h) for recursion stack
 * 
 * Visualization shows:
 * - Comparison path from root to insertion point
 * - Node comparisons during traversal
 * - Final insertion position
 */
export function* bstInsertGenerator(
  initialNodes: TreeNode[],
  initialEdges: TreeEdge[],
  initialRoot: string | undefined,
  valueToInsert: number,
  width: number = 760,
  height: number = 460
): Generator<TreeStep, void, unknown> {
  const nodes = initialNodes.map(n => ({ ...n }));
  const edges = initialEdges.map(e => ({ ...e }));
  let root = initialRoot;

  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    currentValue: valueToInsert,
    description: `Inserting value ${valueToInsert} into BST`,
    timestamp: Date.now(),
  };

  // If tree is empty, create root
  if (!root) {
    const newNodeId = `node-${valueToInsert}`;
    const newNode: TreeNode = {
      id: newNodeId,
      value: valueToInsert,
      x: 0,
      y: 0,
      state: "inserting",
    };
    nodes.push(newNode);
    root = newNodeId;

    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      currentValue: valueToInsert,
      description: `Tree is empty. Creating root node with value ${valueToInsert}`,
      timestamp: Date.now(),
    };

    // Mark as inserted
    newNode.state = "found";
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      currentValue: valueToInsert,
      description: `✓ Successfully inserted ${valueToInsert} as root`,
      timestamp: Date.now(),
    };
    return;
  }

  // Traverse to find insertion point
  let currentId = root;
  const comparisonPath: string[] = [currentId];

  while (true) {
    const current = nodes.find(n => n.id === currentId);
    if (!current) break;

    // Mark current node as comparing
    current.state = "comparing";

    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      currentValue: valueToInsert,
      comparisonPath: [...comparisonPath],
      description: `Comparing ${valueToInsert} with node ${current.value}`,
      timestamp: Date.now(),
    };

    if (valueToInsert === current.value) {
      // Value already exists
      current.state = "found";
      yield {
        nodes: calculateTreeLayout(nodes, edges, root, width, height),
        edges: edges.map(e => ({ ...e })),
        root,
        currentValue: valueToInsert,
        comparisonPath: [...comparisonPath],
        description: `Value ${valueToInsert} already exists in tree. No insertion needed.`,
        timestamp: Date.now(),
      };
      return;
    }

    // Mark as visited after comparison
    current.state = "visited";

    if (valueToInsert < current.value) {
      // Go left
      yield {
        nodes: calculateTreeLayout(nodes, edges, root, width, height),
        edges: edges.map(e => ({ ...e })),
        root,
        currentValue: valueToInsert,
        comparisonPath: [...comparisonPath],
        description: `${valueToInsert} < ${current.value}, going LEFT`,
        timestamp: Date.now(),
      };

      const leftEdge = edges.find(e => e.from === currentId && e.type === "left");
      if (leftEdge) {
        currentId = leftEdge.to;
        comparisonPath.push(currentId);
      } else {
        // Insert as left child
        const newNodeId = `node-${valueToInsert}`;
        const newNode: TreeNode = {
          id: newNodeId,
          value: valueToInsert,
          x: 0,
          y: 0,
          state: "inserting",
          parent: currentId,
        };
        nodes.push(newNode);
        edges.push({ from: currentId, to: newNodeId, type: "left", state: "highlighted" });
        current.left = newNodeId;
        comparisonPath.push(newNodeId);

        yield {
          nodes: calculateTreeLayout(nodes, edges, root, width, height),
          edges: edges.map(e => ({ ...e })),
          root,
          currentValue: valueToInsert,
          comparisonPath: [...comparisonPath],
          description: `Inserting ${valueToInsert} as LEFT child of ${current.value}`,
          timestamp: Date.now(),
        };

        // Mark as successfully inserted
        newNode.state = "found";
        const edge = edges.find(e => e.to === newNodeId);
        if (edge) edge.state = "default";

        yield {
          nodes: calculateTreeLayout(nodes, edges, root, width, height),
          edges: edges.map(e => ({ ...e })),
          root,
          currentValue: valueToInsert,
          comparisonPath: [...comparisonPath],
          description: `✓ Successfully inserted ${valueToInsert}`,
          timestamp: Date.now(),
        };
        break;
      }
    } else {
      // Go right
      yield {
        nodes: calculateTreeLayout(nodes, edges, root, width, height),
        edges: edges.map(e => ({ ...e })),
        root,
        currentValue: valueToInsert,
        comparisonPath: [...comparisonPath],
        description: `${valueToInsert} > ${current.value}, going RIGHT`,
        timestamp: Date.now(),
      };

      const rightEdge = edges.find(e => e.from === currentId && e.type === "right");
      if (rightEdge) {
        currentId = rightEdge.to;
        comparisonPath.push(currentId);
      } else {
        // Insert as right child
        const newNodeId = `node-${valueToInsert}`;
        const newNode: TreeNode = {
          id: newNodeId,
          value: valueToInsert,
          x: 0,
          y: 0,
          state: "inserting",
          parent: currentId,
        };
        nodes.push(newNode);
        edges.push({ from: currentId, to: newNodeId, type: "right", state: "highlighted" });
        current.right = newNodeId;
        comparisonPath.push(newNodeId);

        yield {
          nodes: calculateTreeLayout(nodes, edges, root, width, height),
          edges: edges.map(e => ({ ...e })),
          root,
          currentValue: valueToInsert,
          comparisonPath: [...comparisonPath],
          description: `Inserting ${valueToInsert} as RIGHT child of ${current.value}`,
          timestamp: Date.now(),
        };

        // Mark as successfully inserted
        newNode.state = "found";
        const edge = edges.find(e => e.to === newNodeId);
        if (edge) edge.state = "default";

        yield {
          nodes: calculateTreeLayout(nodes, edges, root, width, height),
          edges: edges.map(e => ({ ...e })),
          root,
          currentValue: valueToInsert,
          comparisonPath: [...comparisonPath],
          description: `✓ Successfully inserted ${valueToInsert}`,
          timestamp: Date.now(),
        };
        break;
      }
    }
  }
}
