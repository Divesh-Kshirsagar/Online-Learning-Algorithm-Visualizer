/**
 * Visualizer Theme Constants
 *
 * Centralized constants for all canvas-based visualizers.
 * These values are used across ArrayVisualizer, GraphVisualizer, TreeVisualizer, etc.
 *
 * NOTE: Canvas API doesn't support CSS variables, so we use hardcoded hex colors here.
 * These are designed for dark mode with good contrast.
 */

// =============================================================================
// CANVAS DIMENSIONS
// =============================================================================

export const CANVAS_SIZES = {
  /** Default array visualizer dimensions */
  array: { width: 800, height: 400 },
  /** Default graph visualizer dimensions */
  graph: { width: 800, height: 500 },
  /** Default tree visualizer dimensions */
  tree: { width: 800, height: 500 },
  /** Default DP table visualizer dimensions */
  dpTable: { width: 800, height: 400 },
} as const;

// =============================================================================
// COLOR PALETTE - ARRAY VISUALIZER
// =============================================================================

export const ARRAY_COLORS = {
  /** Default bar color */
  default: "#6366f1", // indigo-500
  /** Bars being compared */
  comparing: "#f59e0b", // amber-500
  /** Bars being swapped */
  swapping: "#ef4444", // red-500
  /** Sorted bars */
  sorted: "#22c55e", // green-500
  /** Pivot element (QuickSort) */
  pivot: "#a855f7", // purple-500
  /** Current element being processed */
  current: "#3b82f6", // blue-500
  /** Bar outline */
  outline: "#1e1e1e",
  /** Bar value text */
  text: "#ffffff",
  /** Background */
  background: "transparent",
} as const;

// =============================================================================
// COLOR PALETTE - GRAPH VISUALIZER
// =============================================================================

export const GRAPH_COLORS = {
  /** Default node color */
  default: "#6366f1", // indigo-500
  /** Node currently being visited */
  visiting: "#f59e0b", // amber-500
  /** Node already visited */
  visited: "#22c55e", // green-500
  /** Node in final path */
  path: "#3b82f6", // blue-500
  /** Start node */
  start: "#10b981", // emerald-500
  /** End/target node */
  end: "#ef4444", // red-500
  /** Default edge color */
  edge: "#4b5563", // gray-600
  /** Edge in path */
  edgePath: "#3b82f6", // blue-500
  /** Edge being explored */
  edgeActive: "#f59e0b", // amber-500
  /** Node label text */
  nodeText: "#ffffff",
  /** Edge weight text */
  edgeText: "#9ca3af", // gray-400
} as const;

// =============================================================================
// COLOR PALETTE - TREE VISUALIZER
// =============================================================================

export const TREE_COLORS = {
  /** Default node color */
  default: "#6366f1", // indigo-500
  /** Current node being processed */
  current: "#f59e0b", // amber-500
  /** Node being visited in traversal */
  visiting: "#3b82f6", // blue-500
  /** Node already visited */
  visited: "#22c55e", // green-500
  /** Node in result path */
  path: "#a855f7", // purple-500
  /** Node being rotated (AVL) */
  rotating: "#ec4899", // pink-500
  /** Node being heapified */
  heapifying: "#ef4444", // red-500
  /** Node being compared */
  comparing: "#f59e0b", // amber-500
  /** Default edge color */
  edge: "#4b5563", // gray-600
  /** Active/highlighted edge */
  edgeActive: "#6366f1", // indigo-500
  /** Node value text */
  nodeText: "#ffffff",
} as const;

// =============================================================================
// COLOR PALETTE - DP TABLE VISUALIZER
// =============================================================================

export const DP_COLORS = {
  /** Default cell color */
  default: "#374151", // gray-700
  /** Cell being filled/computed */
  computing: "#f59e0b", // amber-500
  /** Cell already computed */
  computed: "#6366f1", // indigo-500
  /** Cell in optimal path/solution */
  optimal: "#22c55e", // green-500
  /** Cell being compared */
  comparing: "#3b82f6", // blue-500
  /** Base case cells */
  baseCase: "#8b5cf6", // violet-500
  /** Cell border */
  border: "#4b5563", // gray-600
  /** Cell text */
  text: "#ffffff",
  /** Header text (indices) */
  headerText: "#9ca3af", // gray-400
} as const;

// =============================================================================
// SIZING CONSTANTS
// =============================================================================

export const NODE_SIZES = {
  /** Graph node radius */
  graphNode: 25,
  /** Tree node radius */
  treeNode: 22,
  /** Minimum bar width for array visualizer */
  minBarWidth: 8,
  /** Maximum bar width for array visualizer */
  maxBarWidth: 40,
  /** Gap between array bars */
  barGap: 2,
} as const;

export const FONT_SIZES = {
  /** Node label font size */
  nodeLabel: 14,
  /** Edge weight font size */
  edgeWeight: 12,
  /** Array value font size */
  arrayValue: 12,
  /** DP cell font size */
  dpCell: 14,
  /** DP header font size */
  dpHeader: 12,
} as const;

export const LINE_WIDTHS = {
  /** Default edge/line width */
  default: 2,
  /** Highlighted/active edge width */
  active: 3,
  /** Node border width */
  nodeBorder: 2,
  /** Bar outline width */
  barOutline: 1,
} as const;

// =============================================================================
// ANIMATION CONSTANTS
// =============================================================================

export const ANIMATION = {
  /** Default playback speed (ms per step) */
  defaultSpeed: 500,
  /** Minimum playback speed */
  minSpeed: 100,
  /** Maximum playback speed */
  maxSpeed: 2000,
  /** Speed step increment */
  speedStep: 100,
} as const;

// =============================================================================
// LAYOUT CONSTANTS
// =============================================================================

export const LAYOUT = {
  /** Padding around canvas content */
  canvasPadding: 40,
  /** Vertical spacing between tree levels */
  treeLevelHeight: 80,
  /** Minimum horizontal spacing between tree nodes */
  treeNodeSpacing: 50,
  /** Graph node padding from edges */
  graphPadding: 50,
} as const;

// =============================================================================
// TYPE EXPORTS
// =============================================================================

export type ArrayColorKey = keyof typeof ARRAY_COLORS;
export type GraphColorKey = keyof typeof GRAPH_COLORS;
export type TreeColorKey = keyof typeof TREE_COLORS;
export type DPColorKey = keyof typeof DP_COLORS;
