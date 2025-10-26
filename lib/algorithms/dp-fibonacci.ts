/**
 * Fibonacci Sequence - Dynamic Programming
 * 
 * Classic DP problem demonstrating:
 * - Overlapping subproblems
 * - Optimal substructure
 * - Bottom-up tabulation
 * - 1D DP table
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(n) or O(1) optimized
 */

import { DPStep, DPCell } from "@/types/dp";

/**
 * Generate visualization steps for Fibonacci using bottom-up DP
 */
export function* fibonacciDPGenerator(n: number): Generator<DPStep> {
  if (n < 0) {
    throw new Error("Input must be non-negative");
  }

  const steps: DPStep[] = [];
  
  // Initialize DP table (1D array represented as 2D for visualization)
  const table: DPCell[][] = [[...Array(n + 1)].map((_, i) => ({
    row: 0,
    col: i,
    value: null,
    state: "empty" as const,
  }))];

  // Column labels
  const colLabels = Array.from({ length: n + 1 }, (_, i) => `F(${i})`);
  const rowLabels = ["Value"];

  // Step 1: Initialization
  yield {
    table: JSON.parse(JSON.stringify(table)),
    message: "Initialize DP table for Fibonacci sequence",
    description: "Initialize DP table for Fibonacci sequence",
    type: "initialization",
    code: "dp = new Array(n + 1)",
    timestamp: Date.now(),
    colLabels,
    rowLabels,
  };

  // Base cases
  if (n >= 0) {
    table[0][0].value = 0;
    table[0][0].state = "computed";
    
    yield {
      table: JSON.parse(JSON.stringify(table)),
      currentCell: { row: 0, col: 0 },
      message: "Base case: F(0) = 0",
      description: "Base case: F(0) = 0",
      type: "computation",
      code: "dp[0] = 0",
      equation: "F(0) = 0",
      timestamp: Date.now(),
      colLabels,
      rowLabels,
    };
  }

  if (n >= 1) {
    table[0][1].value = 1;
    table[0][1].state = "computed";
    
    yield {
      table: JSON.parse(JSON.stringify(table)),
      currentCell: { row: 0, col: 1 },
      message: "Base case: F(1) = 1",
      description: "Base case: F(1) = 1",
      type: "computation",
      code: "dp[1] = 1",
      equation: "F(1) = 1",
      timestamp: Date.now(),
      colLabels,
      rowLabels,
    };
  }

  // Compute Fibonacci values bottom-up
  for (let i = 2; i <= n; i++) {
    // Mark current cell as computing
    table[0][i].state = "computing";
    table[0][i].fromCells = [
      { row: 0, col: i - 1 },
      { row: 0, col: i - 2 },
    ];

    // Temporarily mark dependencies
    const prevState1 = table[0][i - 1].state;
    const prevState2 = table[0][i - 2].state;
    table[0][i - 1].state = "dependency";
    table[0][i - 2].state = "dependency";

    yield {
      table: JSON.parse(JSON.stringify(table)),
      currentCell: { row: 0, col: i },
      message: `Computing F(${i}) from F(${i-1}) and F(${i-2})`,
      description: `Computing F(${i}) from F(${i-1}) and F(${i-2})`,
      type: "computation",
      code: `dp[${i}] = dp[${i-1}] + dp[${i-2}]`,
      equation: `F(${i}) = F(${i-1}) + F(${i-2})`,
      decision: `F(${i}) = ${table[0][i-1].value} + ${table[0][i-2].value}`,
      timestamp: Date.now(),
      colLabels,
      rowLabels,
    };

    // Restore dependency states
    table[0][i - 1].state = prevState1;
    table[0][i - 2].state = prevState2;

    // Compute value
    const value = Number(table[0][i - 1].value) + Number(table[0][i - 2].value);
    table[0][i].value = value;
    table[0][i].state = "computed";

    yield {
      table: JSON.parse(JSON.stringify(table)),
      currentCell: { row: 0, col: i },
      message: `F(${i}) = ${value}`,
      description: `F(${i}) = ${value}`,
      type: "computation",
      code: `dp[${i}] = ${value}`,
      equation: `F(${i}) = ${table[0][i-1].value} + ${table[0][i-2].value} = ${value}`,
      timestamp: Date.now(),
      colLabels,
      rowLabels,
    };
  }

  // Highlight final result
  table[0][n].state = "optimal";
  
  yield {
    table: JSON.parse(JSON.stringify(table)),
    currentCell: { row: 0, col: n },
    message: `Fibonacci sequence complete! F(${n}) = ${table[0][n].value}`,
    description: `Fibonacci sequence complete! F(${n}) = ${table[0][n].value}`,
    type: "completion",
    code: `return dp[${n}]`,
    equation: `Result: F(${n}) = ${table[0][n].value}`,
    optimalPath: [{ row: 0, col: n }],
    timestamp: Date.now(),
    colLabels,
    rowLabels,
  };
}

/**
 * Compute Fibonacci value (non-visualization)
 */
export function fibonacciDP(n: number): number {
  if (n < 0) throw new Error("Input must be non-negative");
  if (n === 0) return 0;
  if (n === 1) return 1;

  const dp: number[] = new Array(n + 1);
  dp[0] = 0;
  dp[1] = 1;

  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }

  return dp[n];
}

/**
 * Space-optimized version (O(1) space)
 */
export function fibonacciOptimized(n: number): number {
  if (n < 0) throw new Error("Input must be non-negative");
  if (n === 0) return 0;
  if (n === 1) return 1;

  let prev2 = 0;
  let prev1 = 1;
  let current = 0;

  for (let i = 2; i <= n; i++) {
    current = prev1 + prev2;
    prev2 = prev1;
    prev1 = current;
  }

  return current;
}

/**
 * Get algorithm metadata
 */
export const fibonacciInfo = {
  name: "Fibonacci Sequence",
  difficulty: "beginner" as const,
  problemType: "sequence" as const,
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  spaceOptimized: "O(1)",
  equation: "F(n) = F(n-1) + F(n-2)",
  baseCase: "F(0) = 0, F(1) = 1",
  description: `
    The Fibonacci sequence is a classic example of dynamic programming.
    Each number is the sum of the two preceding ones, starting from 0 and 1.
    
    This demonstrates:
    - Overlapping subproblems: F(n) uses F(n-1) and F(n-2)
    - Optimal substructure: Optimal solution contains optimal subsolutions
    - Memoization vs Tabulation: Can be solved top-down or bottom-up
    
    The sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, ...
  `,
  useCases: [
    "Introduction to Dynamic Programming",
    "Understanding recursion and memoization",
    "Algorithm optimization techniques",
    "Mathematical sequences",
  ],
  relatedProblems: [
    "Climbing Stairs",
    "House Robber",
    "Min Cost Climbing Stairs",
    "Tribonacci Sequence",
  ],
};
