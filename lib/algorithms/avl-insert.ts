import { TreeStep, TreeNode, TreeEdge } from "@/types/tree";
import { calculateTreeLayout } from "@/lib/visualizers/treeHelpers";

/**
 * AVL Tree Insertion with Self-Balancing
 * 
 * Time Complexity: O(log n) - guaranteed balanced height
 * Space Complexity: O(log n) for recursion stack
 * 
 * Visualization shows:
 * - Insertion path
 * - Height and balance factor updates
 * - Rotation detection (LL, RR, LR, RL)
 * - Rotation execution
 */
export function* avlInsertGenerator(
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
    description: `Inserting value ${valueToInsert} into AVL tree`,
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
      height: 1,
      balanceFactor: 0,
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

  // Insert node and collect path for rebalancing
  const insertPath: string[] = [];
  const result = insertNode(nodes, edges, root, valueToInsert, insertPath);
  
  if (!result.success) {
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      currentValue: valueToInsert,
      description: `Value ${valueToInsert} already exists in tree`,
      timestamp: Date.now(),
    };
    return;
  }

  // Show insertion
  const newNodeId = result.newNodeId!;
  const newNode = nodes.find(n => n.id === newNodeId)!;
  newNode.state = "inserting";

  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    currentValue: valueToInsert,
    description: `Inserted ${valueToInsert}. Now checking balance...`,
    timestamp: Date.now(),
  };

  newNode.state = "found";

  // Update heights and check balance along insertion path (bottom-up)
  for (let i = insertPath.length - 1; i >= 0; i--) {
    const nodeId = insertPath[i];
    const node = nodes.find(n => n.id === nodeId);
    if (!node) continue;

    // Update height
    updateHeight(node, nodes, edges);
    
    // Calculate balance factor
    const bf = calculateBalanceFactor(node, nodes, edges);
    node.balanceFactor = bf;

    node.state = "comparing";
    yield {
      nodes: calculateTreeLayout(nodes, edges, root, width, height),
      edges: edges.map(e => ({ ...e })),
      root,
      currentValue: valueToInsert,
      description: `Checking balance at node ${node.value}: height=${node.height}, BF=${bf}`,
      timestamp: Date.now(),
    };

    node.state = "visited";

    // Check if unbalanced
    if (Math.abs(bf) > 1) {
      node.state = "rotating";
      const leftChild = getChild(node.id, "left", edges, nodes);
      const rightChild = getChild(node.id, "right", edges, nodes);

      let rotationType: "left" | "right" | "left-right" | "right-left" | undefined;

      // Determine rotation type
      if (bf > 1 && leftChild) {
        const leftBF = calculateBalanceFactor(leftChild, nodes, edges);
        if (leftBF >= 0) {
          rotationType = "right";
          yield {
            nodes: calculateTreeLayout(nodes, edges, root, width, height),
            edges: edges.map(e => ({ ...e })),
            root,
            currentValue: valueToInsert,
            rotationType,
            description: `⚠️ Left-Left case detected at ${node.value}. Performing RIGHT rotation...`,
            timestamp: Date.now(),
          };
          
          const newSubRoot = rotateRight(node, nodes, edges);
          if (nodeId === root) root = newSubRoot;
          updateParentChild(node, newSubRoot, nodes, edges);
        } else {
          rotationType = "left-right";
          yield {
            nodes: calculateTreeLayout(nodes, edges, root, width, height),
            edges: edges.map(e => ({ ...e })),
            root,
            currentValue: valueToInsert,
            rotationType,
            description: `⚠️ Left-Right case detected at ${node.value}. Performing LEFT-RIGHT rotation...`,
            timestamp: Date.now(),
          };
          
          rotateLeft(leftChild, nodes, edges);
          yield {
            nodes: calculateTreeLayout(nodes, edges, root, width, height),
            edges: edges.map(e => ({ ...e })),
            root,
            currentValue: valueToInsert,
            description: `Step 1: LEFT rotation on ${leftChild.value}`,
            timestamp: Date.now(),
          };
          
          const newSubRoot = rotateRight(node, nodes, edges);
          if (nodeId === root) root = newSubRoot;
          updateParentChild(node, newSubRoot, nodes, edges);
        }
      } else if (bf < -1 && rightChild) {
        const rightBF = calculateBalanceFactor(rightChild, nodes, edges);
        if (rightBF <= 0) {
          rotationType = "left";
          yield {
            nodes: calculateTreeLayout(nodes, edges, root, width, height),
            edges: edges.map(e => ({ ...e })),
            root,
            currentValue: valueToInsert,
            rotationType,
            description: `⚠️ Right-Right case detected at ${node.value}. Performing LEFT rotation...`,
            timestamp: Date.now(),
          };
          
          const newSubRoot = rotateLeft(node, nodes, edges);
          if (nodeId === root) root = newSubRoot;
          updateParentChild(node, newSubRoot, nodes, edges);
        } else {
          rotationType = "right-left";
          yield {
            nodes: calculateTreeLayout(nodes, edges, root, width, height),
            edges: edges.map(e => ({ ...e })),
            root,
            currentValue: valueToInsert,
            rotationType,
            description: `⚠️ Right-Left case detected at ${node.value}. Performing RIGHT-LEFT rotation...`,
            timestamp: Date.now(),
          };
          
          rotateRight(rightChild, nodes, edges);
          yield {
            nodes: calculateTreeLayout(nodes, edges, root, width, height),
            edges: edges.map(e => ({ ...e })),
            root,
            currentValue: valueToInsert,
            description: `Step 1: RIGHT rotation on ${rightChild.value}`,
            timestamp: Date.now(),
          };
          
          const newSubRoot = rotateLeft(node, nodes, edges);
          if (nodeId === root) root = newSubRoot;
          updateParentChild(node, newSubRoot, nodes, edges);
        }
      }

      // Show result after rotation
      nodes.forEach(n => { if (n.state === "rotating") n.state = "default"; });
      updateAllHeights(nodes, edges);
      
      yield {
        nodes: calculateTreeLayout(nodes, edges, root, width, height),
        edges: edges.map(e => ({ ...e })),
        root,
        currentValue: valueToInsert,
        description: `✓ Rotation complete. Tree rebalanced at ${node.value}`,
        timestamp: Date.now(),
      };

      break; // Only one rotation needed
    }
  }

  // Final state
  nodes.forEach(n => { if (n.state !== "default") n.state = "default"; });
  yield {
    nodes: calculateTreeLayout(nodes, edges, root, width, height),
    edges: edges.map(e => ({ ...e })),
    root,
    currentValue: valueToInsert,
    description: `✓ Successfully inserted ${valueToInsert}. AVL tree remains balanced.`,
    timestamp: Date.now(),
  };
}

// Helper functions
function insertNode(
  nodes: TreeNode[],
  edges: TreeEdge[],
  rootId: string,
  value: number,
  path: string[]
): { success: boolean; newNodeId?: string } {
  let currentId = rootId;
  path.push(currentId);

  while (true) {
    const current = nodes.find(n => n.id === currentId);
    if (!current) return { success: false };

    if (value === current.value) {
      return { success: false }; // Duplicate
    }

    if (value < current.value) {
      const leftEdge = edges.find(e => e.from === currentId && e.type === "left");
      if (leftEdge) {
        currentId = leftEdge.to;
        path.push(currentId);
      } else {
        // Insert as left child
        const newNodeId = `node-${value}-${Date.now()}`;
        const newNode: TreeNode = {
          id: newNodeId,
          value,
          x: 0,
          y: 0,
          state: "default",
          parent: currentId,
          height: 1,
          balanceFactor: 0,
        };
        nodes.push(newNode);
        edges.push({ from: currentId, to: newNodeId, type: "left", state: "default" });
        current.left = newNodeId;
        path.push(newNodeId);
        return { success: true, newNodeId };
      }
    } else {
      const rightEdge = edges.find(e => e.from === currentId && e.type === "right");
      if (rightEdge) {
        currentId = rightEdge.to;
        path.push(currentId);
      } else {
        // Insert as right child
        const newNodeId = `node-${value}-${Date.now()}`;
        const newNode: TreeNode = {
          id: newNodeId,
          value,
          x: 0,
          y: 0,
          state: "default",
          parent: currentId,
          height: 1,
          balanceFactor: 0,
        };
        nodes.push(newNode);
        edges.push({ from: currentId, to: newNodeId, type: "right", state: "default" });
        current.right = newNodeId;
        path.push(newNodeId);
        return { success: true, newNodeId };
      }
    }
  }
}

function updateHeight(node: TreeNode, nodes: TreeNode[], edges: TreeEdge[]): void {
  const leftChild = getChild(node.id, "left", edges, nodes);
  const rightChild = getChild(node.id, "right", edges, nodes);
  
  const leftHeight = leftChild?.height || 0;
  const rightHeight = rightChild?.height || 0;
  
  node.height = 1 + Math.max(leftHeight, rightHeight);
}

function calculateBalanceFactor(node: TreeNode, nodes: TreeNode[], edges: TreeEdge[]): number {
  const leftChild = getChild(node.id, "left", edges, nodes);
  const rightChild = getChild(node.id, "right", edges, nodes);
  
  const leftHeight = leftChild?.height || 0;
  const rightHeight = rightChild?.height || 0;
  
  return leftHeight - rightHeight;
}

function getChild(nodeId: string, type: "left" | "right", edges: TreeEdge[], nodes: TreeNode[]): TreeNode | undefined {
  const edge = edges.find(e => e.from === nodeId && e.type === type);
  return edge ? nodes.find(n => n.id === edge.to) : undefined;
}

function rotateRight(node: TreeNode, nodes: TreeNode[], edges: TreeEdge[]): string {
  const leftChild = getChild(node.id, "left", edges, nodes);
  if (!leftChild) return node.id;

  // Clean up old edges
  const nodeLeftEdgeIdx = edges.findIndex(e => e.from === node.id && e.type === "left");
  const leftRightEdge = edges.find(e => e.from === leftChild.id && e.type === "right");
  
  // Remove node's left edge (to leftChild)
  if (nodeLeftEdgeIdx !== -1) {
    edges.splice(nodeLeftEdgeIdx, 1);
  }
  
  // leftChild's right becomes node's left
  if (leftRightEdge) {
    const leftRightChild = nodes.find(n => n.id === leftRightEdge.to);
    edges.push({ from: node.id, to: leftRightEdge.to, type: "left", state: "default" });
    if (leftRightChild) leftRightChild.parent = node.id;
    node.left = leftRightEdge.to;
    
    // Remove leftChild's old right edge
    const leftRightEdgeIdx = edges.indexOf(leftRightEdge);
    if (leftRightEdgeIdx !== -1) {
      edges.splice(leftRightEdgeIdx, 1);
    }
  } else {
    node.left = undefined;
  }

  // node becomes leftChild's right
  edges.push({ from: leftChild.id, to: node.id, type: "right", state: "default" });
  node.parent = leftChild.id;
  leftChild.right = node.id;

  // Update heights
  updateHeight(node, nodes, edges);
  updateHeight(leftChild, nodes, edges);
  node.balanceFactor = calculateBalanceFactor(node, nodes, edges);
  leftChild.balanceFactor = calculateBalanceFactor(leftChild, nodes, edges);

  return leftChild.id;
}

function rotateLeft(node: TreeNode, nodes: TreeNode[], edges: TreeEdge[]): string {
  const rightChild = getChild(node.id, "right", edges, nodes);
  if (!rightChild) return node.id;

  // Clean up old edges
  const nodeRightEdgeIdx = edges.findIndex(e => e.from === node.id && e.type === "right");
  const rightLeftEdge = edges.find(e => e.from === rightChild.id && e.type === "left");

  // Remove node's right edge (to rightChild)
  if (nodeRightEdgeIdx !== -1) {
    edges.splice(nodeRightEdgeIdx, 1);
  }
  
  // rightChild's left becomes node's right
  if (rightLeftEdge) {
    const rightLeftChild = nodes.find(n => n.id === rightLeftEdge.to);
    edges.push({ from: node.id, to: rightLeftEdge.to, type: "right", state: "default" });
    if (rightLeftChild) rightLeftChild.parent = node.id;
    node.right = rightLeftEdge.to;
    
    // Remove rightChild's old left edge
    const rightLeftEdgeIdx = edges.indexOf(rightLeftEdge);
    if (rightLeftEdgeIdx !== -1) {
      edges.splice(rightLeftEdgeIdx, 1);
    }
  } else {
    node.right = undefined;
  }

  // node becomes rightChild's left
  edges.push({ from: rightChild.id, to: node.id, type: "left", state: "default" });
  node.parent = rightChild.id;
  rightChild.left = node.id;

  // Update heights
  updateHeight(node, nodes, edges);
  updateHeight(rightChild, nodes, edges);
  node.balanceFactor = calculateBalanceFactor(node, nodes, edges);
  rightChild.balanceFactor = calculateBalanceFactor(rightChild, nodes, edges);

  return rightChild.id;
}

function updateParentChild(oldChild: TreeNode, newChild: string, nodes: TreeNode[], edges: TreeEdge[]): void {
  const parentEdge = edges.find(e => e.to === oldChild.id);
  if (parentEdge) {
    const parent = nodes.find(n => n.id === parentEdge.from);
    const edgeType = parentEdge.type;
    
    edges.splice(edges.indexOf(parentEdge), 1);
    edges.push({ from: parentEdge.from, to: newChild, type: edgeType, state: "default" });
    
    if (parent) {
      if (edgeType === "left") parent.left = newChild;
      else parent.right = newChild;
    }
    
    const newChildNode = nodes.find(n => n.id === newChild);
    if (newChildNode) newChildNode.parent = parentEdge.from;
  } else {
    // oldChild was root
    const newChildNode = nodes.find(n => n.id === newChild);
    if (newChildNode) newChildNode.parent = undefined;
  }
}

function updateAllHeights(nodes: TreeNode[], edges: TreeEdge[]): void {
  // Post-order traversal to update heights with cycle detection
  const root = nodes.find(n => !edges.some(e => e.to === n.id));
  if (root) {
    const visited = new Set<string>();
    updateHeightsRecursive(root.id, nodes, edges, visited);
  }
}

function updateHeightsRecursive(
  nodeId: string, 
  nodes: TreeNode[], 
  edges: TreeEdge[],
  visited: Set<string> = new Set()
): void {
  // Prevent infinite recursion
  if (visited.has(nodeId)) {
    console.warn(`Circular reference detected at node ${nodeId}`);
    return;
  }
  
  visited.add(nodeId);
  
  const node = nodes.find(n => n.id === nodeId);
  if (!node) return;

  const leftChild = getChild(nodeId, "left", edges, nodes);
  const rightChild = getChild(nodeId, "right", edges, nodes);

  if (leftChild && !visited.has(leftChild.id)) {
    updateHeightsRecursive(leftChild.id, nodes, edges, visited);
  }
  if (rightChild && !visited.has(rightChild.id)) {
    updateHeightsRecursive(rightChild.id, nodes, edges, visited);
  }

  updateHeight(node, nodes, edges);
  node.balanceFactor = calculateBalanceFactor(node, nodes, edges);
}
