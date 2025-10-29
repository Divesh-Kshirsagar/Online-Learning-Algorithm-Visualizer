/**
 * DSA Sheet Types
 * Types for DSA problem tracking and progress management
 */

export type DifficultyLevel = "EASY" | "MEDIUM" | "HARD";

export type DSAConcept =
  | "Arrays"
  | "BFS"
  | "Backtracking"
  | "Binary"
  | "Binary Search"
  | "Binary Search Tree"
  | "Binary Tree"
  | "Bit Manipulation"
  | "Design"
  | "Dynamic Programming"
  | "Graph"
  | "Greedy"
  | "Hash Table"
  | "Heap"
  | "Intervals"
  | "Linked List";

export interface DSAProblem {
  id: string; // Generated unique ID
  concept: DSAConcept;
  problem: string;
  link: string;
  difficulty: DifficultyLevel;
  platform: "LeetCode" | "GeeksforGeeks" | "SPOJ";
}

export interface DSAProgress {
  id: string;
  user_id: string;
  problem_id: string;
  problem_name: string;
  concept: DSAConcept;
  is_completed: boolean;
  notes: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface DSAProgressStats {
  totalProblems: number;
  completedProblems: number;
  completionPercentage: number;
  conceptStats: {
    concept: DSAConcept;
    total: number;
    completed: number;
    percentage: number;
  }[];
  difficultyStats: {
    difficulty: DifficultyLevel;
    total: number;
    completed: number;
    percentage: number;
  }[];
}

export interface DSAProblemWithProgress extends DSAProblem {
  is_completed: boolean;
  notes: string | null;
  completed_at: string | null;
  progress_id: string | null;
}
