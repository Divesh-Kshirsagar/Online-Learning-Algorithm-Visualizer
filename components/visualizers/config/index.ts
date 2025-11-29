/**
 * Config Panel Components Barrel Export
 *
 * Reusable configuration panel components for visualizers.
 * Each panel handles a specific data structure type.
 */

// Array-based visualizers (sorting, searching)
export { ArrayConfigPanel, generateArray, type ArrayType } from "./ArrayConfigPanel";

// Graph-based visualizers (BFS, DFS, Dijkstra, A*)
export { GraphConfigPanel } from "./GraphConfigPanel";

// Tree-based visualizers (BST, AVL, Heap, Traversals)
export { TreeConfigPanel } from "./TreeConfigPanel";

// Dynamic Programming visualizers (Fibonacci, LCS, Knapsack, etc.)
export { DPConfigPanel, parseNumberArray, validateDPInput } from "./DPConfigPanel";
