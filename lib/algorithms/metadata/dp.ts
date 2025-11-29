/**
 * Dynamic Programming Algorithm Metadata
 *
 * Centralized metadata for all dynamic programming algorithms.
 * Currently implemented: Fibonacci
 * Coming soon: LCS, Knapsack, etc.
 */

import { AlgorithmMetadata } from "@/types/algorithm-metadata";

export const fibonacciMetadata: AlgorithmMetadata = {
  id: "fibonacci",
  name: "Fibonacci Sequence",
  slug: "fibonacci",
  category: "dynamic-programming",
  description:
    "Classic dynamic programming problem demonstrating memoization and tabulation. Each number is the sum of the two preceding numbers.",
  difficulty: "beginner",
  complexity: {
    time: {
      best: "O(n) - DP approach",
      average: "O(n) - DP approach",
      worst: "O(2^n) - naive recursive",
    },
    space: "O(n) tabulation, O(1) space-optimized",
  },
  characteristics: [
    "Overlapping subproblems",
    "Optimal substructure",
    "Can use memoization (top-down)",
    "Can use tabulation (bottom-up)",
    "Space can be optimized to O(1)",
  ],
  useCases: [
    "Teaching DP concepts",
    "Financial modeling (Fibonacci retracement)",
    "Nature patterns (golden ratio)",
    "Algorithm analysis (complexity comparison)",
    "Computer graphics (spiral patterns)",
  ],
  howItWorks: [
    "Base cases: F(0) = 0, F(1) = 1",
    "Recursive relation: F(n) = F(n-1) + F(n-2)",
    "Tabulation: Build table from bottom up",
    "Fill dp[i] = dp[i-1] + dp[i-2]",
    "Return dp[n]",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/dp/fibonacci",
};

// Coming Soon algorithms
export const lcsMetadata: AlgorithmMetadata = {
  id: "lcs",
  name: "Longest Common Subsequence",
  slug: "lcs",
  category: "dynamic-programming",
  description:
    "Finds the longest subsequence common to two sequences. A subsequence is a sequence that appears in the same relative order but not necessarily contiguous.",
  difficulty: "intermediate",
  complexity: {
    time: {
      best: "O(m × n)",
      average: "O(m × n)",
      worst: "O(m × n)",
    },
    space: "O(m × n), can optimize to O(min(m,n))",
  },
  characteristics: [
    "2D DP table",
    "Compares characters of both strings",
    "Can backtrack to find actual LCS",
    "Foundation for diff algorithms",
  ],
  useCases: [
    "Git diff and merge tools",
    "DNA sequence comparison",
    "Plagiarism detection",
    "File comparison utilities",
    "Version control systems",
  ],
  howItWorks: [
    "Create 2D table of size (m+1) × (n+1)",
    "If characters match: dp[i][j] = dp[i-1][j-1] + 1",
    "If not: dp[i][j] = max(dp[i-1][j], dp[i][j-1])",
    "Result is in dp[m][n]",
  ],
  isImplemented: false,
  visualizerPath: "/dashboard/visualizers/dp/lcs",
};

export const knapsackMetadata: AlgorithmMetadata = {
  id: "knapsack",
  name: "0/1 Knapsack Problem",
  slug: "knapsack",
  category: "dynamic-programming",
  description:
    "Given weights and values of items, determine the maximum value that can be obtained by selecting items that fit in a knapsack of given capacity.",
  difficulty: "intermediate",
  complexity: {
    time: {
      best: "O(n × W)",
      average: "O(n × W)",
      worst: "O(n × W)",
    },
    space: "O(n × W), can optimize to O(W)",
  },
  characteristics: [
    "0/1 means item either included or not",
    "Cannot take fractional items",
    "Each item can be used only once",
    "Foundation for resource allocation problems",
  ],
  useCases: [
    "Resource allocation",
    "Investment portfolio optimization",
    "Cutting stock problems",
    "Loading containers efficiently",
    "Budget allocation",
  ],
  howItWorks: [
    "Create 2D table of size (n+1) × (W+1)",
    "For each item and capacity:",
    "If weight ≤ capacity: dp[i][w] = max(dp[i-1][w], value + dp[i-1][w-weight])",
    "Else: dp[i][w] = dp[i-1][w]",
    "Result is in dp[n][W]",
  ],
  isImplemented: false,
  visualizerPath: "/dashboard/visualizers/dp/knapsack",
};

export const coinChangeMetadata: AlgorithmMetadata = {
  id: "coin-change",
  name: "Coin Change Problem",
  slug: "coin-change",
  category: "dynamic-programming",
  description:
    "Given a set of coin denominations and a target amount, find the minimum number of coins needed to make that amount.",
  difficulty: "intermediate",
  complexity: {
    time: {
      best: "O(n × amount)",
      average: "O(n × amount)",
      worst: "O(n × amount)",
    },
    space: "O(amount)",
  },
  characteristics: [
    "Classic 1D DP problem",
    "Unbounded knapsack variant",
    "Each coin can be used unlimited times",
    "Greedy approach doesn't always work",
  ],
  useCases: [
    "Currency exchange systems",
    "Vending machines",
    "Payment processing",
    "Making change efficiently",
    "ATM cash dispensing",
  ],
  howItWorks: [
    "Create array dp[amount+1], initialize to infinity",
    "dp[0] = 0 (0 coins for amount 0)",
    "For each amount i from 1 to target:",
    "For each coin: dp[i] = min(dp[i], dp[i-coin] + 1)",
    "Result is dp[amount]",
  ],
  isImplemented: false,
  visualizerPath: "/dashboard/visualizers/dp/coin-change",
};

/**
 * All dynamic programming algorithm metadata
 */
export const dpAlgorithms: AlgorithmMetadata[] = [
  fibonacciMetadata,
  lcsMetadata,
  knapsackMetadata,
  coinChangeMetadata,
];
