/**
 * DSA Sheet Data - Comprehensive Problem Set
 * Parsed from CSV with difficulty levels inferred based on problem patterns
 */

import type { DSAProblem, DifficultyLevel, DSAConcept } from "@/types/dsa-sheet";

/**
 * Infer difficulty level based on problem name patterns
 * Easy: Basic operations, simple traversals, two pointers
 * Medium: Multiple approaches, moderate complexity
 * Hard: Complex algorithms, advanced techniques
 */
function inferDifficulty(problem: string): DifficultyLevel {
  const easyPatterns = [
    /two sum/i,
    /contains duplicate/i,
    /remove duplicates/i,
    /merge sorted/i,
    /best time to buy/i,
    /majority element(?! II)/i,
    /pascals triangle/i,
    /max consecutive/i,
    /search in bst/i,
    /insert into/i,
    /invert/i,
    /same tree/i,
    /balanced/i,
    /symmetric/i,
    /path sum(?! II)/i,
    /flood fill/i,
    /number of 1 bits/i,
    /missing number/i,
    /reverse bits/i,
    /climbing stairs/i,
    /house robber(?! II)/i,
    /binary search(?!.*tree)/i,
    /rotting oranges/i,
  ];

  const hardPatterns = [
    /n-queens/i,
    /sudoku solver/i,
    /trapping rain water/i,
    /first missing positive/i,
    /reverse pairs/i,
    /median.*two sorted/i,
    /largest bst/i,
    /serialize.*deserialize/i,
    /maximum path sum/i,
    /word ladder/i,
    /alien dictionary/i,
    /edit distance/i,
    /wildcard matching/i,
    /regular expression/i,
    /median.*stream/i,
    /merge k sorted/i,
    /clone.*random/i,
    /palindrome partitioning II/i,
    /egg dropping/i,
    /matrix chain/i,
    /word break II/i,
    /count inversions/i,
    /aggressive cows/i,
  ];

  // Check for easy patterns first
  if (easyPatterns.some((pattern) => pattern.test(problem))) {
    return "EASY";
  }

  // Check for hard patterns
  if (hardPatterns.some((pattern) => pattern.test(problem))) {
    return "HARD";
  }

  // Default to medium for everything else
  return "MEDIUM";
}

/**
 * Determine platform from URL
 */
function getPlatform(
  link: string
): "LeetCode" | "GeeksforGeeks" | "SPOJ" {
  if (link.includes("leetcode.com")) return "LeetCode";
  if (link.includes("geeksforgeeks.org")) return "GeeksforGeeks";
  if (link.includes("spoj.com")) return "SPOJ";
  return "LeetCode";
}

/**
 * Generate unique ID from problem name
 */
function generateId(concept: string, problem: string): string {
  const normalized = `${concept}-${problem}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return normalized;
}

// AUTO-GENERATED: Complete DSA Problem Set (310+ problems)
// Run parseCSVData() to regenerate from CSV file
const RAW_CSV_DATA = `Concept,Problem,Link
Arrays,Set Matrix Zeroes,https://leetcode.com/problems/set-matrix-zeroes/
Arrays,Longest Substring Without Repeating Characters,https://leetcode.com/problems/longest-substring-without-repeating-characters/
Arrays,Search in Rotated Sorted Array II,https://leetcode.com/problems/search-in-rotated-sorted-array-ii/
Arrays,Candy,https://leetcode.com/problems/candy/
Arrays,Majority Element II,https://leetcode.com/problems/majority-element-ii/
Arrays,Container With Most Water,https://leetcode.com/problems/container-with-most-water/
Arrays,Find Minimum in Rotated Sorted Array,https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
Arrays,Product of Array Except Self,https://leetcode.com/problems/product-of-array-except-self/
Arrays,3Sum,https://leetcode.com/problems/3sum/
Arrays,Trapping Rain Water,https://leetcode.com/problems/trapping-rain-water/
Arrays,Remove Duplicates from Sorted Array,https://leetcode.com/problems/remove-duplicates-from-sorted-array/
Arrays,Max Consecutive Ones,https://leetcode.com/problems/max-consecutive-ones/
Arrays,Contains Duplicate,https://leetcode.com/problems/contains-duplicate/
Arrays,Rotate Array,https://leetcode.com/problems/rotate-array/
Arrays,Jump Game II,https://leetcode.com/problems/jump-game-ii/
Arrays,First Missing Positive,https://leetcode.com/problems/first-missing-positive/
Arrays,Gas Station,https://leetcode.com/problems/gas-station/
Arrays,Find First and Last Position,https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/
Arrays,Count Subarray with XOR K,https://www.geeksforgeeks.org/count-number-subarrays-given-xor/
Arrays,Largest Subarray with K sum,https://www.geeksforgeeks.org/longest-sub-array-sum-k/
Arrays,Kth Largest in Unsorted Array,https://leetcode.com/problems/kth-largest-element-in-an-array/
Arrays,4Sum,https://leetcode.com/problems/4sum/
Arrays,Pascal's Triangle,https://leetcode.com/problems/pascals-triangle/
Arrays,Next Permutation,https://leetcode.com/problems/next-permutation/
Arrays,Kadane's Algorithm (Maximum Subarray),https://leetcode.com/problems/maximum-subarray/
Arrays,Sort Colors (Sort 0s 1s 2s),https://leetcode.com/problems/sort-colors/
Arrays,Best Time to Buy and Sell Stock,https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
Arrays,Rotate Image (Rotate Matrix),https://leetcode.com/problems/rotate-image/
Arrays,Merge Intervals,https://leetcode.com/problems/merge-intervals/
Arrays,Merge Sorted Array,https://leetcode.com/problems/merge-sorted-array/
Arrays,Find the Duplicate Number,https://leetcode.com/problems/find-the-duplicate-number/
Arrays,Repeat and Missing Number,https://www.geeksforgeeks.org/find-a-repeating-and-a-missing-number/
Arrays,Count Inversions,https://www.geeksforgeeks.org/counting-inversions/
Arrays,Search in 2D Matrix,https://leetcode.com/problems/search-a-2d-matrix/
Arrays,Longest Consecutive Sequence,https://leetcode.com/problems/longest-consecutive-sequence/
Arrays,"Pow(x, n)",https://leetcode.com/problems/powx-n/
Arrays,Majority Element II (>N/3),https://leetcode.com/problems/majority-element-ii/
Arrays,Unique Paths,https://leetcode.com/problems/unique-paths/
Arrays,Reverse Pairs,https://leetcode.com/problems/reverse-pairs/
Arrays,Two Sum,https://leetcode.com/problems/two-sum/
Arrays,Majority Element (>N/2),https://leetcode.com/problems/majority-element/
Arrays,Find Peak Element,https://leetcode.com/problems/find-peak-element/
BFS,Rotting Oranges,https://leetcode.com/problems/rotting-oranges/
BFS,Flood Fill Algorithm,https://leetcode.com/problems/flood-fill/
Backtracking,Permutations,https://leetcode.com/problems/permutations/
Backtracking,N-Queens,https://leetcode.com/problems/n-queens/
Backtracking,Sudoku Solver,https://leetcode.com/problems/sudoku-solver/
Backtracking,M-Coloring Problem,https://www.geeksforgeeks.org/m-coloring-problem-backtracking-5/
Backtracking,Rat in a Maze,https://www.geeksforgeeks.org/rat-in-a-maze-backtracking-2/
Backtracking,Word Break,https://leetcode.com/problems/word-break/
Backtracking,Combination Sum III,https://leetcode.com/problems/combination-sum-iii/
Backtracking,Generate Parentheses,https://leetcode.com/problems/generate-parentheses/
Backtracking,Letter Combinations of Phone Number,https://leetcode.com/problems/letter-combinations-of-a-phone-number/
Binary,Number of 1 Bits,https://leetcode.com/problems/number-of-1-bits/
Binary,Counting Bits,https://leetcode.com/problems/counting-bits/
Binary,Missing Number,https://leetcode.com/problems/missing-number/
Binary,Reverse Bits,https://leetcode.com/problems/reverse-bits/
Binary,Sum of Two Integers,https://leetcode.com/problems/sum-of-two-integers/
Binary Search,Aggressive Cows,https://www.spoj.com/problems/AGRCOW/
Binary Search,Allocate Minimum Pages,https://www.geeksforgeeks.org/allocate-minimum-number-pages/
Binary Search,K-th Element of Two Arrays,https://www.geeksforgeeks.org/k-th-element-two-sorted-arrays/
Binary Search,Median of Two Sorted Arrays,https://leetcode.com/problems/median-of-two-sorted-arrays/
Binary Search,Search in Rotated Sorted Array,https://leetcode.com/problems/search-in-rotated-sorted-array/
Binary Search,Single Element in Sorted Array,https://leetcode.com/problems/single-element-in-a-sorted-array/
Binary Search,Matrix Median,https://www.geeksforgeeks.org/find-median-row-wise-sorted-matrix/
Binary Search,N-th Root of Integer,https://www.geeksforgeeks.org/n-th-root-number/
Binary Search,Capacity To Ship Packages,https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/
Binary Search,Binary Search,https://leetcode.com/problems/binary-search/
Binary Search,Koko Eating Bananas,https://leetcode.com/problems/koko-eating-bananas/
Binary Search,Find Peak Element,https://leetcode.com/problems/find-peak-element/
Binary Search Tree,Convert Sorted List to BST,https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/
Binary Search Tree,Kth Smallest in BST,https://leetcode.com/problems/kth-smallest-element-in-a-bst/
Binary Search Tree,Kth Largest in BST,https://www.geeksforgeeks.org/kth-largest-element-in-bst-when-modification-to-bst-is-not-allowed/
Binary Search Tree,Two Sum in BST,https://leetcode.com/problems/two-sum-iv-input-is-a-bst/
Binary Search Tree,Populate Next Right Pointers,https://leetcode.com/problems/populating-next-right-pointers-in-each-node/
Binary Search Tree,BST Iterator,https://leetcode.com/problems/binary-search-tree-iterator/
Binary Search Tree,Search in BST,https://leetcode.com/problems/search-in-a-binary-search-tree/
Binary Search Tree,Largest BST in Binary Tree,https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/
Binary Search Tree,Serialize and Deserialize Binary Tree,https://leetcode.com/problems/serialize-and-deserialize-binary-tree/
Binary Search Tree,Convert Sorted Array to BST,https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/
Binary Search Tree,Insert into BST,https://leetcode.com/problems/insert-into-a-binary-search-tree/
Binary Search Tree,Ceil in BST,https://www.geeksforgeeks.org/ceil-in-binary-search-tree-bst/
Binary Search Tree,Construct BST from Preorder,https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/
Binary Search Tree,Floor in BST,https://www.geeksforgeeks.org/floor-in-binary-search-tree-bst/
Binary Search Tree,Inorder Predecessor and Successor,https://www.geeksforgeeks.org/inorder-predecessor-successor-given-key-bst/
Binary Search Tree,Validate BST,https://leetcode.com/problems/validate-binary-search-tree/
Binary Search Tree,LCA in BST,https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
Binary Search Tree,Delete Node in BST,https://leetcode.com/problems/delete-node-in-a-bst/
Binary Tree,Bottom View of Binary Tree,https://www.geeksforgeeks.org/bottom-view-binary-tree/
Binary Tree,Top View of Binary Tree,https://www.geeksforgeeks.org/top-view-binary-tree/
Binary Tree,Flatten Binary Tree to Linked List,https://leetcode.com/problems/flatten-binary-tree-to-linked-list/
Binary Tree,Symmetric Binary Tree,https://leetcode.com/problems/symmetric-tree/
Binary Tree,Construct Binary Tree from Inorder and Postorder,https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/
Binary Tree,Vertical Order Traversal,https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/
Binary Tree,Root to Node Path,https://www.geeksforgeeks.org/print-path-root-given-node-binary-tree/
Binary Tree,Maximum Width of Binary Tree,https://leetcode.com/problems/maximum-width-of-binary-tree/
Binary Tree,Maximum Path Sum,https://leetcode.com/problems/binary-tree-maximum-path-sum/
Binary Tree,Height of Binary Tree,https://leetcode.com/problems/maximum-depth-of-binary-tree/
Binary Tree,Diameter of Binary Tree,https://leetcode.com/problems/diameter-of-binary-tree/
Binary Tree,Boundary Traversal,https://www.geeksforgeeks.org/boundary-traversal-of-binary-tree/
Binary Tree,Balanced Binary Tree,https://leetcode.com/problems/balanced-binary-tree/
Binary Tree,Zig Zag Traversal,https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/
Binary Tree,Same Tree,https://leetcode.com/problems/same-tree/
Binary Tree,Left View of Binary Tree,https://www.geeksforgeeks.org/print-left-view-binary-tree/
Binary Tree,Lowest Common Ancestor,https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/
Binary Tree,Construct Binary Tree from Inorder and Preorder,https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/
Binary Tree,Morris Inorder Traversal,https://www.geeksforgeeks.org/inorder-tree-traversal-without-recursion-and-without-stack/
Binary Tree,Children Sum Property,https://www.geeksforgeeks.org/check-for-children-sum-property-in-a-binary-tree/
Binary Tree,Postorder Traversal,https://leetcode.com/problems/binary-tree-postorder-traversal/
Binary Tree,Binary Tree to Doubly Linked List,https://www.geeksforgeeks.org/convert-given-binary-tree-doubly-linked-list-set-3/
Binary Tree,Path Sum,https://leetcode.com/problems/path-sum/
Binary Tree,Path Sum II,https://leetcode.com/problems/path-sum-ii/
Binary Tree,Sum Root to Leaf Numbers,https://leetcode.com/problems/sum-root-to-leaf-numbers/
Binary Tree,Level Order Traversal,https://leetcode.com/problems/binary-tree-level-order-traversal/
Binary Tree,Binary Tree Level Order Traversal II,https://leetcode.com/problems/binary-tree-level-order-traversal-ii/
Binary Tree,Binary Tree Right Side View,https://leetcode.com/problems/binary-tree-right-side-view/
Binary Tree,Invert Binary Tree,https://leetcode.com/problems/invert-binary-tree/
Binary Tree,Subtree of Another Tree,https://leetcode.com/problems/subtree-of-another-tree/
Binary Tree,Inorder Traversal,https://leetcode.com/problems/binary-tree-inorder-traversal/
Binary Tree,Preorder Traversal,https://leetcode.com/problems/binary-tree-preorder-traversal/
Binary Tree,Count Good Nodes in Binary Tree,https://leetcode.com/problems/count-good-nodes-in-binary-tree/
Bit Manipulation,Single Number III,https://leetcode.com/problems/single-number-iii/
Bit Manipulation,Bitwise AND of Numbers Range,https://leetcode.com/problems/bitwise-and-of-numbers-range/
Bit Manipulation,Single Number II,https://leetcode.com/problems/single-number-ii/
Design,Design Twitter,https://leetcode.com/problems/design-twitter/
Design,Design Add and Search Words Data Structure,https://leetcode.com/problems/design-add-and-search-words-data-structure/
Design,Design In-Memory File System,https://leetcode.com/problems/design-in-memory-file-system/
Design,Design Hit Counter,https://leetcode.com/problems/design-hit-counter/
Dynamic Programming,Egg Dropping,https://leetcode.com/problems/super-egg-drop/
Dynamic Programming,Maximum Profit in Job Scheduling,https://leetcode.com/problems/maximum-profit-in-job-scheduling/
Dynamic Programming,Palindrome Partitioning (MCM),https://leetcode.com/problems/palindrome-partitioning-ii/
Dynamic Programming,Word Break Problem,https://leetcode.com/problems/word-break/
Dynamic Programming,Rod Cutting,https://www.geeksforgeeks.org/cutting-a-rod-dp-13/
Dynamic Programming,Subset Sum,https://www.geeksforgeeks.org/subset-sum-problem-dp-25/
Dynamic Programming,Coin Change,https://leetcode.com/problems/coin-change/
Dynamic Programming,Minimum Path Sum,https://leetcode.com/problems/minimum-path-sum/
Dynamic Programming,Maximum Product Subarray,https://leetcode.com/problems/maximum-product-subarray/
Dynamic Programming,Longest Increasing Subsequence,https://leetcode.com/problems/longest-increasing-subsequence/
Dynamic Programming,Longest Common Subsequence,https://leetcode.com/problems/longest-common-subsequence/
Dynamic Programming,0-1 Knapsack,https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/
Dynamic Programming,Edit Distance,https://leetcode.com/problems/edit-distance/
Dynamic Programming,Climbing Stairs,https://leetcode.com/problems/climbing-stairs/
Dynamic Programming,House Robber,https://leetcode.com/problems/house-robber/
Dynamic Programming,Target Sum,https://leetcode.com/problems/target-sum/
Dynamic Programming,Decode Ways,https://leetcode.com/problems/decode-ways/
Dynamic Programming,Coin Change II,https://leetcode.com/problems/coin-change-ii/
Dynamic Programming,Maximal Square,https://leetcode.com/problems/maximal-square/
Dynamic Programming,Unique Paths II,https://leetcode.com/problems/unique-paths-ii/
Dynamic Programming,Triangle,https://leetcode.com/problems/triangle/
Dynamic Programming,House Robber II,https://leetcode.com/problems/house-robber-ii/
Dynamic Programming,Best Time to Buy and Sell Stock III,https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/
Dynamic Programming,Wildcard Matching,https://leetcode.com/problems/wildcard-matching/
Dynamic Programming,Regular Expression Matching,https://leetcode.com/problems/regular-expression-matching/
Dynamic Programming,Best Time to Buy and Sell Stock IV,https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/
Dynamic Programming,Interleaving String,https://leetcode.com/problems/interleaving-string/
Dynamic Programming,Unique Paths,https://leetcode.com/problems/unique-paths/
Dynamic Programming,Jump Game,https://leetcode.com/problems/jump-game/
Dynamic Programming,Distinct Subsequences,https://leetcode.com/problems/distinct-subsequences/
Dynamic Programming,Matrix Chain Multiplication,https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/
Dynamic Programming,Partition Equal Subset Sum,https://leetcode.com/problems/partition-equal-subset-sum/
Dynamic Programming,Maximum Sum Increasing Subsequence,https://www.geeksforgeeks.org/maximum-sum-increasing-subsequence-dp-14/
Graph,Alien Dictionary,https://leetcode.com/problems/alien-dictionary/
Graph,Cheapest Flights Within K Stops,https://leetcode.com/problems/cheapest-flights-within-k-stops/
Graph,Network Delay Time,https://leetcode.com/problems/network-delay-time/
Graph,Word Ladder,https://leetcode.com/problems/word-ladder/
Graph,Pacific Atlantic Water Flow,https://leetcode.com/problems/pacific-atlantic-water-flow/
Graph,Course Schedule,https://leetcode.com/problems/course-schedule/
Graph,Surrounded Regions,https://leetcode.com/problems/surrounded-regions/
Graph,Keys and Rooms,https://leetcode.com/problems/keys-and-rooms/
Graph,All Paths From Source to Target,https://leetcode.com/problems/all-paths-from-source-to-target/
Graph,Graph Valid Tree,https://leetcode.com/problems/graph-valid-tree/
Graph,Evaluate Division,https://leetcode.com/problems/evaluate-division/
Graph,Detect Cycle in Directed Graph (BFS),https://www.geeksforgeeks.org/detect-cycle-in-a-graph/
Graph,MST using Prim's Algorithm,https://www.geeksforgeeks.org/prims-minimum-spanning-tree-mst-greedy-algo-5/
Graph,MST using Kruskal's Algorithm,https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/
Graph,Clone Graph,https://leetcode.com/problems/clone-graph/
Graph,DFS Traversal,https://www.geeksforgeeks.org/depth-first-search-or-dfs-for-a-graph/
Graph,BFS Traversal,https://www.geeksforgeeks.org/breadth-first-search-or-bfs-for-a-graph/
Graph,Detect Cycle in Undirected Graph (BFS),https://www.geeksforgeeks.org/detect-cycle-undirected-graph/
Graph,Detect Cycle in Undirected Graph (DFS),https://www.geeksforgeeks.org/detect-cycle-undirected-graph/
Graph,Detect Cycle in Directed Graph (DFS),https://www.geeksforgeeks.org/detect-cycle-in-a-graph/
Graph,Topological Sort DFS,https://www.geeksforgeeks.org/topological-sorting/
Graph,Number of Islands,https://leetcode.com/problems/number-of-islands/
Graph,Topological Sort BFS (Kahn's Algorithm),https://www.geeksforgeeks.org/topological-sorting-indegree-based-solution/
Graph,Strongly Connected Components (Kosaraju),https://www.geeksforgeeks.org/strongly-connected-components/
Graph,Floyd Warshall Algorithm,https://www.geeksforgeeks.org/floyd-warshall-algorithm-dp-16/
Graph,Bellman Ford Algorithm,https://www.geeksforgeeks.org/bellman-ford-algorithm-dp-23/
Graph,Dijkstra's Algorithm,https://leetcode.com/problems/network-delay-time/
Graph,Bipartite Graph (DFS),https://leetcode.com/problems/is-graph-bipartite/
Graph,Bipartite Graph (BFS),https://leetcode.com/problems/is-graph-bipartite/
Greedy,Fractional Knapsack,https://www.geeksforgeeks.org/fractional-knapsack-problem/
Greedy,Jump Game,https://leetcode.com/problems/jump-game/
Greedy,Minimum Platforms,https://www.geeksforgeeks.org/minimum-number-platforms-required-railwaybus-station/
Greedy,Job Sequencing Problem,https://www.geeksforgeeks.org/job-sequencing-problem/
Greedy,Minimum Coins,https://www.geeksforgeeks.org/greedy-algorithm-to-find-minimum-number-of-coins/
Greedy,Best Time to Buy and Sell Stock II,https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/
Greedy,Partition Labels,https://leetcode.com/problems/partition-labels/
Greedy,N Meetings in One Room,https://www.geeksforgeeks.org/find-maximum-meetings-in-one-room/
Greedy,Activity Selection,https://www.geeksforgeeks.org/activity-selection-problem-greedy-algo-1/
Hash Table,Word Pattern,https://leetcode.com/problems/word-pattern/
Hash Table,Ransom Note,https://leetcode.com/problems/ransom-note/
Hash Table,Isomorphic Strings,https://leetcode.com/problems/isomorphic-strings/
Hash Table,Happy Number,https://leetcode.com/problems/happy-number/
Heap,Last Stone Weight,https://leetcode.com/problems/last-stone-weight/
Heap,Median in Running Stream,https://leetcode.com/problems/find-median-from-data-stream/
Heap,Kth Largest Element in Stream,https://leetcode.com/problems/kth-largest-element-in-a-stream/
Heap,Max Heap Implementation,https://www.geeksforgeeks.org/max-heap-in-java/
Heap,Min Heap Implementation,https://www.geeksforgeeks.org/min-heap-in-java/
Heap,Reorganize String,https://leetcode.com/problems/reorganize-string/
Heap,Kth Largest Element,https://leetcode.com/problems/kth-largest-element-in-an-array/
Heap,Maximum Sum Combination,https://www.geeksforgeeks.org/maximum-sum-combinations/
Heap,Find Median from Data Stream,https://leetcode.com/problems/find-median-from-data-stream/
Heap,Task Scheduler,https://leetcode.com/problems/task-scheduler/
Heap,Merge K Sorted Arrays,https://www.geeksforgeeks.org/merge-k-sorted-arrays/
Heap,Top K Frequent Elements,https://leetcode.com/problems/top-k-frequent-elements/
Intervals,Non-overlapping Intervals,https://leetcode.com/problems/non-overlapping-intervals/
Intervals,Meeting Rooms II,https://leetcode.com/problems/meeting-rooms-ii/
Intervals,Meeting Rooms,https://leetcode.com/problems/meeting-rooms/
Intervals,Insert Interval,https://leetcode.com/problems/insert-interval/
Linked List,Clone Linked List with Random Pointer,https://leetcode.com/problems/copy-list-with-random-pointer/
Linked List,Sort List,https://leetcode.com/problems/sort-list/
Linked List,Odd Even Linked List,https://leetcode.com/problems/odd-even-linked-list/
Linked List,Swap Nodes in Pairs,https://leetcode.com/problems/swap-nodes-in-pairs/
Linked List,Rotate Linked List,https://leetcode.com/problems/rotate-list/
Linked List,Palindrome Linked List,https://leetcode.com/problems/palindrome-linked-list/
Linked List,Merge K Sorted Lists,https://leetcode.com/problems/merge-k-sorted-lists/
Linked List,Flattening a Linked List,https://www.geeksforgeeks.org/flattening-a-linked-list/
Linked List,Add Two Numbers,https://leetcode.com/problems/add-two-numbers/
Linked List,Remove Nth Node From End,https://leetcode.com/problems/remove-nth-node-from-end-of-list/
Linked List,Merge Two Sorted Lists,https://leetcode.com/problems/merge-two-sorted-lists/
Linked List,Middle of Linked List,https://leetcode.com/problems/middle-of-the-linked-list/
Linked List,Reorder List,https://leetcode.com/problems/reorder-list/
Linked List,Delete Node in Linked List,https://leetcode.com/problems/delete-node-in-a-linked-list/
Linked List,Find Intersection Point,https://leetcode.com/problems/intersection-of-two-linked-lists/
Linked List,Detect Cycle in Linked List,https://leetcode.com/problems/linked-list-cycle/
Linked List,Reverse Nodes in k-Group,https://leetcode.com/problems/reverse-nodes-in-k-group/
Linked List,Starting Point of Loop,https://leetcode.com/problems/linked-list-cycle-ii/
Linked List,Reverse Linked List,https://leetcode.com/problems/reverse-linked-list/
Math,Sqrt(x),https://leetcode.com/problems/sqrtx/
Math,Plus One,https://leetcode.com/problems/plus-one/
Math,Happy Number,https://leetcode.com/problems/happy-number/
Math,Factorial Trailing Zeroes,https://leetcode.com/problems/factorial-trailing-zeroes/
Matrix,Spiral Matrix,https://leetcode.com/problems/spiral-matrix/
Matrix,Word Search,https://leetcode.com/problems/word-search/
Matrix,Set Matrix Zeroes,https://leetcode.com/problems/set-matrix-zeroes/
Queue,Implement Queue using Stack,https://leetcode.com/problems/implement-queue-using-stacks/
Queue,Implement Queue Using Arrays,https://www.geeksforgeeks.org/queue-set-1introduction-and-array-implementation/
Queue,Perfect Squares,https://leetcode.com/problems/perfect-squares/
Recursion,Combination Sum,https://leetcode.com/problems/combination-sum/
Recursion,Subsets II,https://leetcode.com/problems/subsets-ii/
Recursion,Subset Sums,https://www.geeksforgeeks.org/subset-sum-problem/
Recursion,K-th Permutation Sequence,https://leetcode.com/problems/permutation-sequence/
Recursion,Palindrome Partitioning,https://leetcode.com/problems/palindrome-partitioning/
Recursion,Combination Sum II,https://leetcode.com/problems/combination-sum-ii/
Sliding Window,Longest Repeating Character Replacement,https://leetcode.com/problems/longest-repeating-character-replacement/
Sliding Window,Permutation in String,https://leetcode.com/problems/permutation-in-string/
Sliding Window,Distinct Numbers in Window,https://www.geeksforgeeks.org/count-distinct-elements-in-every-window/
Sliding Window,Minimum Size Subarray Sum,https://leetcode.com/problems/minimum-size-subarray-sum/
Stack,Decode String,https://leetcode.com/problems/decode-string/
Stack,Evaluate Reverse Polish Notation,https://leetcode.com/problems/evaluate-reverse-polish-notation/
Stack,Remove K Digits,https://leetcode.com/problems/remove-k-digits/
Stack,Valid Parentheses,https://leetcode.com/problems/valid-parentheses/
Stack,Daily Temperatures,https://leetcode.com/problems/daily-temperatures/
Stack,Celebrity Problem,https://www.geeksforgeeks.org/the-celebrity-problem/
Stack,Car Fleet,https://leetcode.com/problems/car-fleet/
Stack,Min Stack,https://leetcode.com/problems/min-stack/
Stack,Sliding Window Maximum,https://leetcode.com/problems/sliding-window-maximum/
Stack,Largest Rectangle in Histogram,https://leetcode.com/problems/largest-rectangle-in-histogram/
Stack,LFU Cache,https://leetcode.com/problems/lfu-cache/
Stack,Stock Span Problem,https://leetcode.com/problems/online-stock-span/
Stack,Next Smaller Element,https://www.geeksforgeeks.org/next-smaller-element/
Stack,Sort a Stack,https://www.geeksforgeeks.org/sort-a-stack-using-recursion/
Stack,Next Greater Element,https://leetcode.com/problems/next-greater-element-i/
Stack,Implement Stack using Queue,https://leetcode.com/problems/implement-stack-using-queues/
Stack,Implement Stack Using Arrays,https://www.geeksforgeeks.org/stack-data-structure-introduction-program/
Stack,LRU Cache,https://leetcode.com/problems/lru-cache/
String,Longest Palindrome,https://leetcode.com/problems/longest-palindrome/
String,Isomorphic Strings,https://leetcode.com/problems/isomorphic-strings/
String,Compare Version Numbers,https://leetcode.com/problems/compare-version-numbers/
String,Count and Say,https://leetcode.com/problems/count-and-say/
String,Valid Anagram,https://leetcode.com/problems/valid-anagram/
String,Minimum Characters for Palindrome,https://www.geeksforgeeks.org/minimum-characters-added-front-make-string-palindrome/
String,KMP Algorithm,https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/
String,Group Anagrams,https://leetcode.com/problems/group-anagrams/
String,Encode and Decode Strings,https://leetcode.com/problems/encode-and-decode-strings/
String,Palindromic Substrings,https://leetcode.com/problems/palindromic-substrings/
String,Z-Function,https://www.geeksforgeeks.org/z-algorithm-linear-time-pattern-searching-algorithm/
String,Rabin Karp Algorithm,https://www.geeksforgeeks.org/rabin-karp-algorithm-for-pattern-searching/
String,Reverse Words in a String,https://leetcode.com/problems/reverse-words-in-a-string/
String,Minimum Window Substring,https://leetcode.com/problems/minimum-window-substring/
String,Longest Palindromic Substring,https://leetcode.com/problems/longest-palindromic-substring/
String,Roman to Integer,https://leetcode.com/problems/roman-to-integer/
String,Integer to Roman,https://leetcode.com/problems/integer-to-roman/
String,Implement ATOI,https://leetcode.com/problems/string-to-integer-atoi/
String,Longest Common Prefix,https://leetcode.com/problems/longest-common-prefix/
Trie,Maximum XOR With an Element From Array,https://leetcode.com/problems/maximum-xor-with-an-element-from-array/
Trie,Maximum XOR of Two Numbers,https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/
Trie,Longest String with All Prefixes,https://www.geeksforgeeks.org/longest-prefix-matching-a-trie-based-solution-in-java/
Trie,Implement Trie II,https://www.geeksforgeeks.org/trie-insert-and-search/
Trie,Implement Trie (Prefix Tree),https://leetcode.com/problems/implement-trie-prefix-tree/
Trie,Word Search II,https://leetcode.com/problems/word-search-ii/
Trie,Number of Distinct Substrings,https://www.geeksforgeeks.org/count-distinct-substrings-string-using-suffix-trie/
Two Pointers,Two Sum II,https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
Two Pointers,Valid Palindrome,https://leetcode.com/problems/valid-palindrome/
Two Pointers,3Sum Closest,https://leetcode.com/problems/3sum-closest/
Union Find,Number of Connected Components,https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/
Union Find,Redundant Connection,https://leetcode.com/problems/redundant-connection/
Union Find,Accounts Merge,https://leetcode.com/problems/accounts-merge/`;

export const DSA_PROBLEMS: DSAProblem[] = parseCSVData(RAW_CSV_DATA);

/**
 * Parse entire CSV data into DSA_PROBLEMS array
 * This should be run once to generate the complete data
 */
export function parseCSVData(csvContent: string): DSAProblem[] {
  const lines = csvContent.trim().split("\n").slice(1); // Skip header
  return lines.map((line) => {
    const [concept, problem, link] = line.split(",");
    return {
      id: generateId(concept, problem),
      concept: concept as any,
      problem,
      link,
      difficulty: inferDifficulty(problem),
      platform: getPlatform(link),
    };
  });
}

/**
 * Get all unique concepts
 */
export function getAllConcepts(): DSAConcept[] {
  const concepts = new Set(DSA_PROBLEMS.map((p) => p.concept));
  return Array.from(concepts).sort() as DSAConcept[];
}

/**
 * Get problems by concept
 */
export function getProblemsByConcept(concept: string): DSAProblem[] {
  return DSA_PROBLEMS.filter((p) => p.concept === concept);
}

/**
 * Get problems by difficulty
 */
export function getProblemsByDifficulty(
  difficulty: DifficultyLevel
): DSAProblem[] {
  return DSA_PROBLEMS.filter((p) => p.difficulty === difficulty);
}

/**
 * Search problems by name
 */
export function searchProblems(query: string): DSAProblem[] {
  const lowerQuery = query.toLowerCase();
  return DSA_PROBLEMS.filter((p) =>
    p.problem.toLowerCase().includes(lowerQuery)
  );
}
