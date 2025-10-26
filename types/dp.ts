/**
 * Dynamic Programming Visualizer Type Definitions
 * 
 * Types for DP table visualization, memoization display,
 * and state transitions.
 */

import { VisualizerStep } from "./visualizer";

/**
 * Position in a 2D DP table
 */
export interface Position {
  row: number;
  col: number;
}

/**
 * State of a DP cell during computation
 */
export type DPCellState = 
  | "empty"       // Not yet computed
  | "computing"   // Currently being computed
  | "computed"    // Computation complete
  | "optimal"     // Part of optimal solution path
  | "dependency"; // Dependency of current cell

/**
 * Individual cell in DP table
 */
export interface DPCell {
  row: number;
  col: number;
  value: number | string | null;
  state: DPCellState;
  fromCells?: Position[];  // Cells this depends on
  equation?: string;       // Computation equation for this cell
  decision?: string;       // Decision made (e.g., "take" vs "skip")
}

/**
 * Recursive call information for top-down approach
 */
export interface RecursiveCall {
  functionName: string;
  parameters: string[];
  depth: number;
  isMemoized: boolean;  // Was this result cached?
}

/**
 * DP visualization step
 */
export interface DPStep extends VisualizerStep {
  table: DPCell[][];              // 2D DP table
  currentCell?: Position;          // Cell being computed
  recursiveCalls?: RecursiveCall[]; // Call stack (top-down)
  filledCells?: Position[];        // Cells computed so far
  optimalPath?: Position[];        // Final solution path
  equation?: string;               // Current DP equation being evaluated
  decision?: string;               // Current decision explanation
  memoTable?: Map<string, number>; // Memoization cache (top-down)
  rowLabels?: string[];            // Labels for rows (e.g., item names)
  colLabels?: string[];            // Labels for columns (e.g., weights)
  highlightCells?: Position[];     // Additional cells to highlight
  message?: string;                // Human-readable message for this step
  code?: string;                   // Code snippet for this step
  type?: string;                   // Step type (initialization, computation, completion)
}

/**
 * DP approach type
 */
export type DPApproach = "top-down" | "bottom-up" | "comparison";

/**
 * DP problem type for categorization
 */
export type DPProblemType =
  | "sequence"        // 1D problems (Fibonacci, Climbing Stairs)
  | "knapsack"        // 0/1 Knapsack variants
  | "string"          // String DP (LCS, Edit Distance)
  | "path"            // Grid path problems
  | "subsequence"     // Subsequence problems (LIS)
  | "partition"       // Subset/partition problems
  | "optimization";   // General optimization

/**
 * Configuration for DP algorithm
 */
export interface DPConfig {
  problemType: DPProblemType;
  approach: DPApproach;
  tableRows: number;
  tableCols: number;
  is1D?: boolean;              // Is this a 1D DP problem?
  showEquation?: boolean;       // Show equation below table
  showCallStack?: boolean;      // Show recursive call stack
  showMemoization?: boolean;    // Show memoization cache
  animateTransitions?: boolean; // Animate state changes
}

/**
 * Metadata for DP algorithm
 */
export interface DPAlgorithmInfo {
  name: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  problemType: DPProblemType;
  timeComplexity: string;
  spaceComplexity: string;
  spaceOptimized?: string;     // Space complexity if optimized
  equation: string;            // Main DP equation
  baseCase: string;            // Base case description
  description: string;
  useCases: string[];
  relatedProblems: string[];
}

/**
 * Input configuration for specific DP problems
 */
export interface FibonacciInput {
  n: number;  // Target Fibonacci number
}

export interface KnapsackInput {
  items: KnapsackItem[];
  capacity: number;
}

export interface KnapsackItem {
  name: string;
  weight: number;
  value: number;
}

export interface LCSInput {
  string1: string;
  string2: string;
}

export interface EditDistanceInput {
  source: string;
  target: string;
}

export interface CoinChangeInput {
  coins: number[];
  amount: number;
}

export interface SubsetSumInput {
  numbers: number[];
  targetSum: number;
}

export interface PathProblemInput {
  grid: number[][];
}

export interface LISInput {
  sequence: number[];
}

/**
 * Union type for all DP inputs
 */
export type DPInput =
  | FibonacciInput
  | KnapsackInput
  | LCSInput
  | EditDistanceInput
  | CoinChangeInput
  | SubsetSumInput
  | PathProblemInput
  | LISInput;

/**
 * Result of DP computation
 */
export interface DPResult {
  optimalValue: number | string;
  optimalSolution?: any;       // Actual solution (items, path, etc.)
  tableSize: { rows: number; cols: number };
  stepsCount: number;
  approach: DPApproach;
}
