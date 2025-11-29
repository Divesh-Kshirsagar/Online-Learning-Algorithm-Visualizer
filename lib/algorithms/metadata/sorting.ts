/**
 * Sorting Algorithm Metadata
 *
 * Centralized metadata for all sorting algorithms.
 * Used by visualizer pages and AlgorithmInfoCard component.
 */

import { AlgorithmMetadata } from "@/types/algorithm-metadata";

export const bubbleSortMetadata: AlgorithmMetadata = {
  id: "bubble-sort",
  name: "Bubble Sort",
  slug: "bubble-sort",
  category: "sorting",
  description:
    "A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
  difficulty: "beginner",
  complexity: {
    time: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    space: "O(1)",
  },
  characteristics: [
    "Simple to understand and implement",
    "Stable sorting algorithm",
    "In-place sorting (no extra memory needed)",
    "Adaptive - efficient for nearly sorted data",
    "Good for small datasets or teaching purposes",
  ],
  useCases: [
    "Educational purposes - learning sorting concepts",
    "Small datasets where simplicity is preferred",
    "Nearly sorted data (with early termination optimization)",
    "When memory is extremely limited",
  ],
  howItWorks: [
    "Start at the beginning of the array",
    "Compare adjacent elements",
    "Swap them if they are in the wrong order",
    "Move to the next pair and repeat",
    "After each pass, the largest unsorted element 'bubbles up' to its correct position",
    "Repeat until no swaps are needed",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/array/bubble-sort",
  isStable: true,
  isInPlace: true,
};

export const quickSortMetadata: AlgorithmMetadata = {
  id: "quick-sort",
  name: "Quick Sort",
  slug: "quick-sort",
  category: "sorting",
  description:
    "A highly efficient divide-and-conquer sorting algorithm that works by selecting a 'pivot' element and partitioning the array around it.",
  difficulty: "intermediate",
  complexity: {
    time: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n²)",
    },
    space: "O(log n)",
  },
  characteristics: [
    "Divide-and-conquer algorithm",
    "In-place sorting",
    "Not stable (equal elements may change relative order)",
    "Very efficient in practice",
    "Cache-friendly due to sequential memory access",
    "Worst case occurs with already sorted data (with naive pivot)",
  ],
  useCases: [
    "General-purpose sorting for large datasets",
    "When average-case performance matters most",
    "Systems where cache performance is important",
    "Standard library implementations (with optimizations)",
  ],
  howItWorks: [
    "Select a pivot element (last element in this implementation)",
    "Partition: move smaller elements left, larger elements right",
    "Place pivot in its correct final position",
    "Recursively apply to left and right subarrays",
    "Combine results (elements are already in place)",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/array/quick-sort",
  isStable: false,
  isInPlace: true,
};

export const mergeSortMetadata: AlgorithmMetadata = {
  id: "merge-sort",
  name: "Merge Sort",
  slug: "merge-sort",
  category: "sorting",
  description:
    "A stable, divide-and-conquer sorting algorithm that divides the array into halves, recursively sorts them, and merges the sorted halves.",
  difficulty: "intermediate",
  complexity: {
    time: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
    },
    space: "O(n)",
  },
  characteristics: [
    "Divide-and-conquer algorithm",
    "Stable sorting algorithm",
    "Guaranteed O(n log n) time complexity",
    "Requires additional memory for merging",
    "Parallelizable - good for multi-threaded implementations",
    "Predictable performance regardless of input",
  ],
  useCases: [
    "When stable sorting is required",
    "Sorting linked lists (no random access needed)",
    "External sorting (large files that don't fit in memory)",
    "When guaranteed worst-case performance is needed",
    "Parallel processing environments",
  ],
  howItWorks: [
    "Divide the array into two halves",
    "Recursively sort each half",
    "Merge the two sorted halves",
    "Compare elements from both halves",
    "Place smaller element in result array",
    "Repeat until all elements are merged",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/array/merge-sort",
  isStable: true,
  isInPlace: false,
};

export const binarySearchMetadata: AlgorithmMetadata = {
  id: "binary-search",
  name: "Binary Search",
  slug: "binary-search",
  category: "searching",
  description:
    "An efficient search algorithm that finds an element in a sorted array by repeatedly dividing the search interval in half.",
  difficulty: "beginner",
  complexity: {
    time: {
      best: "O(1)",
      average: "O(log n)",
      worst: "O(log n)",
    },
    space: "O(1)",
  },
  characteristics: [
    "Requires sorted input array",
    "Divide-and-conquer approach",
    "Extremely efficient for large datasets",
    "Logarithmic time complexity",
    "Simple to implement",
  ],
  useCases: [
    "Searching in sorted arrays/lists",
    "Finding insertion points",
    "Database indexing",
    "Dictionary/phonebook lookups",
    "Finding boundaries (lower/upper bound)",
  ],
  howItWorks: [
    "Start with the entire sorted array",
    "Find the middle element",
    "If target equals middle, return found",
    "If target is smaller, search left half",
    "If target is larger, search right half",
    "Repeat until found or search space is empty",
  ],
  isImplemented: true,
  visualizerPath: "/dashboard/visualizers/array/binary-search",
};

/**
 * All sorting/searching algorithm metadata
 */
export const sortingAlgorithms: AlgorithmMetadata[] = [
  bubbleSortMetadata,
  quickSortMetadata,
  mergeSortMetadata,
  binarySearchMetadata,
];
