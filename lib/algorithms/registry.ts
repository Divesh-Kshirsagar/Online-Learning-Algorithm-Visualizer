/**
 * Algorithm Registry
 *
 * Central registry for all algorithms in the application.
 * Provides lookup functions, filtering by category, and aggregated metadata.
 *
 * TODO: Future enhancements:
 * - Add prerequisite algorithms for learning paths
 * - Add related algorithms for recommendations
 * - Add tags for advanced filtering (iterative, recursive, greedy, etc.)
 * - Integrate with user progress tracking
 */

import { AlgorithmMetadata, AlgorithmCategory } from "@/types/algorithm-metadata";
import {
  sortingAlgorithms,
  graphAlgorithms,
  treeAlgorithms,
  dpAlgorithms,
} from "./metadata";

/**
 * All algorithms in a flat array
 */
export const allAlgorithms: AlgorithmMetadata[] = [
  ...sortingAlgorithms,
  ...graphAlgorithms,
  ...treeAlgorithms,
  ...dpAlgorithms,
];

/**
 * Algorithms grouped by category
 */
export const algorithmsByCategory: Record<AlgorithmCategory, AlgorithmMetadata[]> = {
  sorting: sortingAlgorithms.filter((a) => a.category === "sorting"),
  searching: sortingAlgorithms.filter((a) => a.category === "searching"),
  graph: graphAlgorithms,
  tree: treeAlgorithms,
  "dynamic-programming": dpAlgorithms,
  // Coming soon categories
  maze: [],
  "hash-table": [],
};

/**
 * Get algorithm by ID
 */
export function getAlgorithmById(id: string): AlgorithmMetadata | undefined {
  return allAlgorithms.find((a) => a.id === id);
}

/**
 * Get algorithm by slug
 */
export function getAlgorithmBySlug(slug: string): AlgorithmMetadata | undefined {
  return allAlgorithms.find((a) => a.slug === slug);
}

/**
 * Get algorithms by category
 */
export function getAlgorithmsByCategory(category: AlgorithmCategory): AlgorithmMetadata[] {
  return algorithmsByCategory[category] || [];
}

/**
 * Get only implemented algorithms
 */
export function getImplementedAlgorithms(): AlgorithmMetadata[] {
  return allAlgorithms.filter((a) => a.isImplemented);
}

/**
 * Get coming soon algorithms
 */
export function getComingSoonAlgorithms(): AlgorithmMetadata[] {
  return allAlgorithms.filter((a) => !a.isImplemented);
}

/**
 * Search algorithms by name or description
 * TODO: Consider using fuzzy search library (fuse.js) for better matching
 */
export function searchAlgorithms(query: string): AlgorithmMetadata[] {
  const lowerQuery = query.toLowerCase();
  return allAlgorithms.filter(
    (a) =>
      a.name.toLowerCase().includes(lowerQuery) ||
      a.description.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Category display names for UI
 */
export const categoryDisplayNames: Record<AlgorithmCategory, string> = {
  sorting: "Sorting",
  searching: "Searching",
  graph: "Graph",
  tree: "Trees",
  "dynamic-programming": "Dynamic Programming",
  maze: "Maze Algorithms",
  "hash-table": "Hash Tables",
};

/**
 * Category descriptions for UI
 */
export const categoryDescriptions: Record<AlgorithmCategory, string> = {
  sorting: "Arrange elements in a specific order",
  searching: "Find elements efficiently in data structures",
  graph: "Traverse and analyze graph structures",
  tree: "Work with hierarchical tree data structures",
  "dynamic-programming": "Solve complex problems by breaking them into subproblems",
  maze: "Generate and solve maze puzzles",
  "hash-table": "Efficient key-value storage and retrieval",
};

/**
 * Get algorithm count statistics
 */
export function getAlgorithmStats() {
  const total = allAlgorithms.length;
  const implemented = allAlgorithms.filter((a) => a.isImplemented).length;
  const comingSoon = total - implemented;

  const byCategory = Object.entries(algorithmsByCategory).map(([category, algos]) => ({
    category: category as AlgorithmCategory,
    displayName: categoryDisplayNames[category as AlgorithmCategory],
    total: algos.length,
    implemented: algos.filter((a) => a.isImplemented).length,
  }));

  return {
    total,
    implemented,
    comingSoon,
    byCategory,
  };
}
