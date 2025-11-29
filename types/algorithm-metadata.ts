/**
 * Algorithm Metadata Type Definitions
 *
 * Centralized type definitions for algorithm metadata used across the application.
 * This enables consistent algorithm information display and future features like
 * algorithm comparisons, curriculum planning, and search/filter.
 */

export type AlgorithmCategory =
  | "sorting"
  | "searching"
  | "graph"
  | "tree"
  | "dynamic-programming"
  | "maze"
  | "hash-table";

export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

export interface TimeComplexity {
  best: string;
  average: string;
  worst: string;
}

export interface AlgorithmComplexity {
  time: TimeComplexity;
  space: string;
}

export interface AlgorithmMetadata {
  /** Unique identifier (e.g., "bubble-sort", "bfs") */
  id: string;

  /** Display name (e.g., "Bubble Sort", "Breadth-First Search") */
  name: string;

  /** URL slug for routing */
  slug: string;

  /** Algorithm category */
  category: AlgorithmCategory;

  /** Brief description of the algorithm */
  description: string;

  /** Difficulty level for learners */
  difficulty: DifficultyLevel;

  /** Time and space complexity */
  complexity: AlgorithmComplexity;

  /** Key characteristics/properties */
  characteristics: string[];

  /** Real-world use cases */
  useCases: string[];

  /** Step-by-step explanation of how it works */
  howItWorks: string[];

  /** Whether the visualizer is implemented */
  isImplemented: boolean;

  /** Path to the visualizer page */
  visualizerPath: string;

  /** Whether the algorithm is stable (for sorting) */
  isStable?: boolean;

  /** Whether it's in-place (for sorting) */
  isInPlace?: boolean;
}

/**
 * Helper type for partial metadata (for coming soon pages)
 */
export type PartialAlgorithmMetadata = Pick<
  AlgorithmMetadata,
  "id" | "name" | "slug" | "category" | "description" | "difficulty" | "visualizerPath"
> & {
  isImplemented: false;
  expectedFeatures?: string[];
};

/**
 * Union type for all algorithm metadata
 */
export type AnyAlgorithmMetadata = AlgorithmMetadata | PartialAlgorithmMetadata;
