export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      blogs: {
        Row: {
          id: string
          title: string
          slug: string
          author_id: string
          published: boolean
          created_at: string
          updated_at: string
          image_url: string | null
          content: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          author_id: string
          published?: boolean
          created_at?: string
          updated_at?: string
          image_url?: string | null
          content: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          author_id?: string
          published?: boolean
          created_at?: string
          updated_at?: string
          image_url?: string | null
          content?: string
        }
      }
      lessons: {
        Row: {
          id: string
          name: string
          slug: string
          short_description: string
          published: boolean
          difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
          compatible_views: string[]
          algorithm_key: string
          description: string
          mermaid_diagram: string | null
          time_complexity: Json
          code_snippets: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          short_description: string
          published?: boolean
          difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
          compatible_views?: string[]
          algorithm_key: string
          description: string
          mermaid_diagram?: string | null
          time_complexity?: Json
          code_snippets?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          short_description?: string
          published?: boolean
          difficulty?: 'Beginner' | 'Intermediate' | 'Advanced'
          compatible_views?: string[]
          algorithm_key?: string
          description?: string
          mermaid_diagram?: string | null
          time_complexity?: Json
          code_snippets?: Json
          created_at?: string
          updated_at?: string
        }
      }
      saved_visualizations: {
        Row: {
          id: string
          user_id: string
          name: string
          view_type: string
          data: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          view_type: string
          data: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          view_type?: string
          data?: Json
          created_at?: string
          updated_at?: string
        }
      }
      user_lesson_progress: {
        Row: {
          id: string
          user_id: string
          lesson_slug: string
          completed_at: string
        }
        Insert: {
          id?: string
          user_id: string
          lesson_slug: string
          completed_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          lesson_slug?: string
          completed_at?: string
        }
      }
      user_profiles: {
        Row: {
          id: string
          email: string
          display_name: string | null
          photo_url: string | null
          subscription_tier: 'free' | 'pro'
          is_admin: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          display_name?: string | null
          photo_url?: string | null
          subscription_tier?: 'free' | 'pro'
          is_admin?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          display_name?: string | null
          photo_url?: string | null
          subscription_tier?: 'free' | 'pro'
          is_admin?: boolean
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
