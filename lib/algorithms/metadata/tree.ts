/**
 * Tree Algorithm Metadata
 *
 * Centralized metadata for all tree algorithms including:
 * - Tree traversals (Inorder, Preorder, Postorder, Level Order)
 * - Binary Search Tree (BST) operations
 * - AVL Tree (self-balancing)
 * - Heap data structure
 */

import { AlgorithmMetadata } from "@/types/algorithm-metadata";

export const treeTraversalsMetadata: AlgorithmMetadata = {
  id: "tree-traversals",
  name: "Tree Traversals",
  slug: "tree-traversals",
  category: "tree",
  description:
    "Methods to visit all nodes in a tree structure. Includes Inorder (Left-Root-Right), Preorder (Root-Left-Right), Postorder (Left-Right-Root), and Level Order (BFS).",
  difficulty: "beginner",
  complexity: {
    time: {
      best: "O(n)",
      average: "O(n)",
      worst: "O(n)",
    },
    space: "O(h) recursive, O(n) level-order",
  },
  characteristics: [
    "Four main traversal methods",
    "Inorder gives sorted output for BST",
    "Preorder useful for tree serialization",
    "Postorder useful for tree deletion",
    "Level-order uses queue (BFS approach)",
  ],
  useCases: [
    "Expression tree evaluation",
    "Tree serialization/deserialization",
    "Getting sorted elements from BST",
    "Directory structure traversal",
    "XML/HTML DOM parsing",
    "Compiler syntax tree processing",
  ],
  howItWorks: [
    "Inorder: Left → Root → Right (recursively)",
    "Preorder: Root → Left → Right (recursively)",
    "Postorder: Left → Right → Root (recursively)",
    "Level Order: Use queue, process level by level",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/trees/tree-traversals",
};

export const bstMetadata: AlgorithmMetadata = {
  id: "bst",
  name: "Binary Search Tree (BST)",
  slug: "bst",
  category: "tree",
  description:
    "A binary tree where left children are smaller and right children are larger than the parent node. Supports efficient search, insert, and delete operations.",
  difficulty: "intermediate",
  complexity: {
    time: {
      best: "O(log n)",
      average: "O(log n)",
      worst: "O(n) - skewed tree",
    },
    space: "O(n)",
  },
  characteristics: [
    "Left child < Parent < Right child",
    "Efficient search in balanced tree",
    "Can degenerate to linked list",
    "Inorder traversal gives sorted output",
    "Foundation for self-balancing trees",
  ],
  useCases: [
    "Database indexing",
    "Symbol tables in compilers",
    "Priority queues (alternative to heap)",
    "Auto-complete features",
    "Spell checkers",
    "Range queries",
  ],
  howItWorks: [
    "Search: Compare with root, go left if smaller, right if larger",
    "Insert: Find correct leaf position following BST property",
    "Delete: Three cases - leaf, one child, two children",
    "For two children: Replace with inorder successor/predecessor",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/trees/bst",
};

export const avlMetadata: AlgorithmMetadata = {
  id: "avl",
  name: "AVL Tree",
  slug: "avl",
  category: "tree",
  description:
    "A self-balancing binary search tree where the heights of left and right subtrees differ by at most one. Uses rotations to maintain balance.",
  difficulty: "advanced",
  complexity: {
    time: {
      best: "O(log n)",
      average: "O(log n)",
      worst: "O(log n)",
    },
    space: "O(n)",
  },
  characteristics: [
    "Height-balanced BST",
    "Balance factor: -1, 0, or 1",
    "Four rotation types: LL, RR, LR, RL",
    "Guarantees O(log n) operations",
    "More rigidly balanced than Red-Black trees",
  ],
  useCases: [
    "Database indexing (when reads > writes)",
    "In-memory data structures",
    "Applications requiring fast lookups",
    "Language dictionaries",
    "File system organization",
    "Real-time applications",
  ],
  howItWorks: [
    "Insert like regular BST",
    "Check balance factor of each ancestor",
    "If unbalanced (|balance| > 1), perform rotation:",
    "  - Left-Left case: Right rotation",
    "  - Right-Right case: Left rotation",
    "  - Left-Right case: Left then Right rotation",
    "  - Right-Left case: Right then Left rotation",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/trees/avl",
};

export const heapMetadata: AlgorithmMetadata = {
  id: "heap",
  name: "Heap Data Structure",
  slug: "heap",
  category: "tree",
  description:
    "A complete binary tree that satisfies the heap property. In a max-heap, parent nodes are greater than children; in a min-heap, parent nodes are smaller.",
  difficulty: "intermediate",
  complexity: {
    time: {
      best: "O(1) peek, O(log n) insert/delete",
      average: "O(log n) insert/delete",
      worst: "O(log n) insert/delete",
    },
    space: "O(n)",
  },
  characteristics: [
    "Complete binary tree (filled level by level)",
    "Max-heap: Parent ≥ Children",
    "Min-heap: Parent ≤ Children",
    "Can be implemented using array",
    "Parent at i, children at 2i+1, 2i+2",
  ],
  useCases: [
    "Priority queues",
    "Heap sort algorithm",
    "Finding k largest/smallest elements",
    "Graph algorithms (Dijkstra, Prim)",
    "Event-driven simulation",
    "Task scheduling (OS)",
  ],
  howItWorks: [
    "Insert: Add at end, bubble up (heapify up)",
    "Extract: Remove root, move last to root, bubble down (heapify down)",
    "Build heap: Bottom-up heapify from last non-leaf",
    "Heapify: Compare parent with children, swap if needed",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/trees/heap",
};

/**
 * All tree algorithm metadata
 */
export const treeAlgorithms: AlgorithmMetadata[] = [
  treeTraversalsMetadata,
  bstMetadata,
  avlMetadata,
  heapMetadata,
];
