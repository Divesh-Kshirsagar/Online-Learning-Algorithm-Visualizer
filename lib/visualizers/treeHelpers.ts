import { BinarySearchTree, TreeNode, TreeEdge } from "@/types/tree";

/**
 * Calculate tree layout positions using recursive algorithm
 * Places nodes in a binary tree layout with proper spacing
 */
export function calculateTreeLayout(
  nodes: TreeNode[],
  edges: TreeEdge[],
  rootId: string | undefined,
  width: number,
  height: number
): TreeNode[] {
  if (!rootId || nodes.length === 0) return nodes;

  const nodeMap = new Map(nodes.map(n => [n.id, { ...n }]));
  const verticalSpacing = height / (getTreeHeight(rootId, edges) + 1);
  
  // Calculate positions recursively
  positionNode(rootId, width / 2, 40, width / 4, verticalSpacing, nodeMap, edges);
  
  return Array.from(nodeMap.values());
}

/**
 * Recursively position a node and its children
 */
function positionNode(
  nodeId: string,
  x: number,
  y: number,
  horizontalSpacing: number,
  verticalSpacing: number,
  nodeMap: Map<string, TreeNode>,
  edges: TreeEdge[]
): void {
  const node = nodeMap.get(nodeId);
  if (!node) return;

  node.x = x;
  node.y = y;

  // Position left child
  const leftEdge = edges.find(e => e.from === nodeId && e.type === "left");
  if (leftEdge) {
    positionNode(
      leftEdge.to,
      x - horizontalSpacing,
      y + verticalSpacing,
      horizontalSpacing / 2,
      verticalSpacing,
      nodeMap,
      edges
    );
  }

  // Position right child
  const rightEdge = edges.find(e => e.from === nodeId && e.type === "right");
  if (rightEdge) {
    positionNode(
      rightEdge.to,
      x + horizontalSpacing,
      y + verticalSpacing,
      horizontalSpacing / 2,
      verticalSpacing,
      nodeMap,
      edges
    );
  }
}

/**
 * Get the height of a tree
 */
function getTreeHeight(nodeId: string, edges: TreeEdge[]): number {
  const leftEdge = edges.find(e => e.from === nodeId && e.type === "left");
  const rightEdge = edges.find(e => e.from === nodeId && e.type === "right");

  let leftHeight = 0;
  let rightHeight = 0;

  if (leftEdge) {
    leftHeight = getTreeHeight(leftEdge.to, edges);
  }
  if (rightEdge) {
    rightHeight = getTreeHeight(rightEdge.to, edges);
  }

  return 1 + Math.max(leftHeight, rightHeight);
}

/**
 * Generate a sample BST from an array of values
 */
export function generateBSTFromArray(values: number[]): BinarySearchTree {
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  let root: string | undefined;

  values.forEach(value => {
    const result = insertIntoBST(nodes, edges, root, value);
    root = result.root;
  });

  return { nodes, edges, root };
}

/**
 * Insert a value into BST (helper for tree generation)
 */
function insertIntoBST(
  nodes: TreeNode[],
  edges: TreeEdge[],
  rootId: string | undefined,
  value: number
): { root: string } {
  const newNodeId = `node-${value}-${Date.now()}`;
  const newNode: TreeNode = {
    id: newNodeId,
    value,
    x: 0,
    y: 0,
    state: "default",
  };

  if (!rootId) {
    nodes.push(newNode);
    return { root: newNodeId };
  }

  // Find insertion position
  let currentId = rootId;
  while (true) {
    const current = nodes.find(n => n.id === currentId);
    if (!current) break;

    if (value < current.value) {
      // Go left
      const leftEdge = edges.find(e => e.from === currentId && e.type === "left");
      if (leftEdge) {
        currentId = leftEdge.to;
      } else {
        // Insert as left child
        newNode.parent = currentId;
        nodes.push(newNode);
        edges.push({ from: currentId, to: newNodeId, type: "left", state: "default" });
        current.left = newNodeId;
        break;
      }
    } else {
      // Go right
      const rightEdge = edges.find(e => e.from === currentId && e.type === "right");
      if (rightEdge) {
        currentId = rightEdge.to;
      } else {
        // Insert as right child
        newNode.parent = currentId;
        nodes.push(newNode);
        edges.push({ from: currentId, to: newNodeId, type: "right", state: "default" });
        current.right = newNodeId;
        break;
      }
    }
  }

  return { root: rootId };
}

/**
 * Generate a balanced BST for demonstration
 */
export function generateBalancedBST(): BinarySearchTree {
  // Values that will create a relatively balanced tree
  const values = [50, 25, 75, 12, 37, 62, 87, 6, 18, 31, 43];
  return generateBSTFromArray(values);
}

/**
 * Generate a sample BST with configurable size
 */
export function generateSampleBST(nodeCount: number = 7): BinarySearchTree {
  const values: number[] = [];
  const usedValues = new Set<number>();

  // Generate unique random values
  while (values.length < nodeCount) {
    const value = Math.floor(Math.random() * 100) + 1;
    if (!usedValues.has(value)) {
      values.push(value);
      usedValues.add(value);
    }
  }

  return generateBSTFromArray(values);
}

/**
 * Find a node in the tree by value
 */
export function findNodeByValue(nodes: TreeNode[], value: number): TreeNode | undefined {
  return nodes.find(n => n.value === value);
}

/**
 * Get children of a node
 */
export function getChildren(nodeId: string, edges: TreeEdge[]): { left?: string; right?: string } {
  const leftEdge = edges.find(e => e.from === nodeId && e.type === "left");
  const rightEdge = edges.find(e => e.from === nodeId && e.type === "right");

  return {
    left: leftEdge?.to,
    right: rightEdge?.to,
  };
}

/**
 * Calculate AVL balance factor
 */
export function calculateBalanceFactor(nodeId: string, edges: TreeEdge[]): number {
  const children = getChildren(nodeId, edges);
  const leftHeight = children.left ? getTreeHeight(children.left, edges) : 0;
  const rightHeight = children.right ? getTreeHeight(children.right, edges) : 0;
  return leftHeight - rightHeight;
}
