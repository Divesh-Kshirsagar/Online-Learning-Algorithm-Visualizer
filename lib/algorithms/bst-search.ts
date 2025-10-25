import { TreeStep, TreeNode, TreeEdge } from "@/types/tree";
import { calculateTreeLayout } from "@/lib/visualizers/treeHelpers";

/**
 * Binary Search Tree Search Generator
 * 
 * Time Complexity: O(h) where h is height (O(log n) balanced, O(n) worst case)
 * Space Complexity: O(h) for recursion stack
 * 
 * Visualization shows:
 * - Comparison path from root to target
 * - Decision making at each node
 * - Target found or not found result
 */
export function* bstSearchGenerator(
  initialNodes: TreeNode[],
  initialEdges: TreeEdge[],
  initialRoot: string | undefined,
  valueToFind: number,
  width: number = 760,
  height: number = 460
): Generator<TreeStep, void, unknown> {
  const nodes = initialNodes.map(n => ({ ...n }));
  const edges = initialEdges.map(e => ({ ...e }));
  const root = initialRoot;

  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    currentValue: valueToFind,
    description: `Searching for value ${valueToFind} in BST`,
    timestamp: Date.now(),
  };

  if (!root) {
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      currentValue: valueToFind,
      description: `Tree is empty. Value ${valueToFind} not found.`,
      timestamp: Date.now(),
    };
    return;
  }

  // Traverse tree to search
  let currentId = root;
  const comparisonPath: string[] = [currentId];
  let found = false;

  while (currentId) {
    const current = nodes.find(n => n.id === currentId);
    if (!current) break;

    // Mark current node as comparing
    current.state = "comparing";

    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      currentValue: valueToFind,
      comparisonPath: [...comparisonPath],
      description: `Comparing ${valueToFind} with node ${current.value}`,
      timestamp: Date.now(),
    };

    if (valueToFind === current.value) {
      // Found the value!
      current.state = "found";
      found = true;

      yield {
        nodes: calculateTreeLayout(nodes, edges, root, width, height),
        edges: edges.map(e => ({ ...e })),
        root,
        currentValue: valueToFind,
        comparisonPath: [...comparisonPath],
        description: `✓ Found! Value ${valueToFind} exists in the tree`,
        timestamp: Date.now(),
      };
      return;
    }

    // Mark as visited after comparison
    current.state = "visited";

    if (valueToFind < current.value) {
      // Go left
      yield {
        nodes: calculateTreeLayout(nodes, edges, root, width, height),
        edges: edges.map(e => ({ ...e })),
        root,
        currentValue: valueToFind,
        comparisonPath: [...comparisonPath],
        description: `${valueToFind} < ${current.value}, searching LEFT subtree`,
        timestamp: Date.now(),
      };

      const leftEdge = edges.find(e => e.from === currentId && e.type === "left");
      if (leftEdge) {
        leftEdge.state = "highlighted";
        currentId = leftEdge.to;
        comparisonPath.push(currentId);
      } else {
        // Dead end - not found
        yield {
          nodes: calculateTreeLayout(nodes, edges, root, width, height),
          edges: edges.map(e => ({ ...e })),
          root,
          currentValue: valueToFind,
          comparisonPath: [...comparisonPath],
          description: `✗ No left child. Value ${valueToFind} not found in tree.`,
          timestamp: Date.now(),
        };
        return;
      }
    } else {
      // Go right
      yield {
        nodes: calculateTreeLayout(nodes, edges, root, width, height),
        edges: edges.map(e => ({ ...e })),
        root,
        currentValue: valueToFind,
        comparisonPath: [...comparisonPath],
        description: `${valueToFind} > ${current.value}, searching RIGHT subtree`,
        timestamp: Date.now(),
      };

      const rightEdge = edges.find(e => e.from === currentId && e.type === "right");
      if (rightEdge) {
        rightEdge.state = "highlighted";
        currentId = rightEdge.to;
        comparisonPath.push(currentId);
      } else {
        // Dead end - not found
        yield {
          nodes: calculateTreeLayout(nodes, edges, root, width, height),
          edges: edges.map(e => ({ ...e })),
          root,
          currentValue: valueToFind,
          comparisonPath: [...comparisonPath],
          description: `✗ No right child. Value ${valueToFind} not found in tree.`,
          timestamp: Date.now(),
        };
        return;
      }
    }
  }

  if (!found) {
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      currentValue: valueToFind,
      comparisonPath: [...comparisonPath],
      description: `✗ Value ${valueToFind} not found in tree`,
      timestamp: Date.now(),
    };
  }
}
