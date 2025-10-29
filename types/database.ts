/**
 * Database types matching Supabase schema
 * Generated from sql.md schema definitions
 */

// User Profile Types
export interface UserProfile {
  id: string;
  email: string;
  display_name: string | null;
  photo_url: string | null;
  subscription_tier: "free" | "pro";
  is_admin: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateUserProfileInput {
  id: string;
  email: string;
  display_name?: string | null;
  photo_url?: string | null;
  subscription_tier?: "free" | "pro";
  is_admin?: boolean;
}

export interface UpdateUserProfileInput {
  display_name?: string | null;
  photo_url?: string | null;
  subscription_tier?: "free" | "pro";
}

// Blog Types
export interface Blog {
  id: string;
  title: string;
  slug: string;
  author_id: string;
  published: boolean;
  created_at: string;
  updated_at: string;
  image_url: string | null;
  content: string;
}

export interface CreateBlogInput {
  title: string;
  slug: string;
  author_id: string;
  content: string;
  published?: boolean;
  image_url?: string | null;
}

export interface UpdateBlogInput {
  title?: string;
  slug?: string;
  content?: string;
  published?: boolean;
  image_url?: string | null;
}

// Lesson Types
export interface TimeComplexity {
  average?: string;
  worst?: string;
  best?: string;
  space?: string;
}

export interface CodeSnippet {
  language: string;
  code: string;
}

export interface Lesson {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  published: boolean;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  compatible_views: string[];
  algorithm_key: string;
  description: string;
  mermaid_diagram: string | null;
  time_complexity: TimeComplexity;
  code_snippets: CodeSnippet[];
  created_at: string;
  updated_at: string;
}

export interface CreateLessonInput {
  name: string;
  slug: string;
  short_description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  compatible_views: string[];
  algorithm_key: string;
  description: string;
  published?: boolean;
  mermaid_diagram?: string | null;
  time_complexity?: TimeComplexity;
  code_snippets?: CodeSnippet[];
}

export interface UpdateLessonInput {
  name?: string;
  slug?: string;
  short_description?: string;
  difficulty?: "Beginner" | "Intermediate" | "Advanced";
  compatible_views?: string[];
  algorithm_key?: string;
  description?: string;
  published?: boolean;
  mermaid_diagram?: string | null;
  time_complexity?: TimeComplexity;
  code_snippets?: CodeSnippet[];
}

// Saved Visualization Types
export interface SavedVisualization {
  id: string;
  user_id: string;
  name: string;
  view_type: string;
  data: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface CreateSavedVisualizationInput {
  user_id: string;
  name: string;
  view_type: string;
  data: Record<string, unknown>;
}

export interface UpdateSavedVisualizationInput {
  name?: string;
  view_type?: string;
  data?: Record<string, unknown>;
}

// User Lesson Progress Types
export interface UserLessonProgress {
  id: string;
  user_id: string;
  lesson_slug: string;
  completed_at: string;
}

export interface CreateUserLessonProgressInput {
  user_id: string;
  lesson_slug: string;
}

// DSA Progress Types
export interface DSAProgress {
  id: string;
  user_id: string;
  problem_id: string;
  problem_name: string;
  concept: string;
  is_completed: boolean;
  notes: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateDSAProgressInput {
  user_id: string;
  problem_id: string;
  problem_name: string;
  concept: string;
  is_completed?: boolean;
  notes?: string | null;
}

export interface UpdateDSAProgressInput {
  is_completed?: boolean;
  notes?: string | null;
}

export interface DSAProgressStats {
  total_problems: number;
  completed_problems: number;
  completion_percentage: number;
}

export interface DSAConceptStats {
  concept: string;
  total: number;
  completed: number;
  percentage: number;
}

// Query Result Types (with joins)
export interface BlogWithAuthor extends Blog {
  author: {
    display_name: string | null;
    photo_url: string | null;
    email: string;
  } | null;
}

export interface UserProfileWithStats extends UserProfile {
  completed_lessons_count: number;
  saved_visualizations_count: number;
}

// Pagination Types
export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
