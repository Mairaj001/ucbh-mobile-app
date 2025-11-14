export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      career_mapping: {
        Row: {
          career_id: number
          id: number
          question_id: number
          weight: number
        }
        Insert: {
          career_id: number
          id?: number
          question_id: number
          weight?: number
        }
        Update: {
          career_id?: number
          id?: number
          question_id?: number
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "career_mapping_career_id_fkey"
            columns: ["career_id"]
            isOneToOne: false
            referencedRelation: "careers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "career_mapping_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questionnaire"
            referencedColumns: ["id"]
          },
        ]
      }
      careers: {
        Row: {
          created_at: string
          description_en: string
          description_fr: string
          education_requirements: Json
          id: number
          is_active: boolean
          job_outlook: Database["public"]["Enums"]["outlook_level"] | null
          responsibilities: Json
          teer: number
          title_en: string
          title_fr: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description_en: string
          description_fr: string
          education_requirements?: Json
          id?: number
          is_active?: boolean
          job_outlook?: Database["public"]["Enums"]["outlook_level"] | null
          responsibilities?: Json
          teer: number
          title_en: string
          title_fr: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_en?: string
          description_fr?: string
          education_requirements?: Json
          id?: number
          is_active?: boolean
          job_outlook?: Database["public"]["Enums"]["outlook_level"] | null
          responsibilities?: Json
          teer?: number
          title_en?: string
          title_fr?: string
          updated_at?: string
        }
        Relationships: []
      }
      education_pathways: {
        Row: {
          career_id: number
          created_at: string
          duration: string | null
          id: number
          institution_name: string
          link: string | null
          location: string | null
          program_name: string
          updated_at: string
        }
        Insert: {
          career_id: number
          created_at?: string
          duration?: string | null
          id?: number
          institution_name: string
          link?: string | null
          location?: string | null
          program_name: string
          updated_at?: string
        }
        Update: {
          career_id?: number
          created_at?: string
          duration?: string | null
          id?: number
          institution_name?: string
          link?: string | null
          location?: string | null
          program_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "education_pathways_career_id_fkey"
            columns: ["career_id"]
            isOneToOne: false
            referencedRelation: "careers"
            referencedColumns: ["id"]
          },
        ]
      }
      export_jobs: {
        Row: {
          created_at: string
          error_message: string | null
          format: Database["public"]["Enums"]["export_format"]
          id: number
          status: string
          storage_path: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          format?: Database["public"]["Enums"]["export_format"]
          id?: number
          status?: string
          storage_path?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          format?: Database["public"]["Enums"]["export_format"]
          id?: number
          status?: string
          storage_path?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          language_preference: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          full_name?: string | null
          id: string
          language_preference?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          language_preference?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      questionnaire: {
        Row: {
          category: Database["public"]["Enums"]["question_category"]
          created_at: string
          id: number
          is_active: boolean
          question_text_en: string
          question_text_fr: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          category?: Database["public"]["Enums"]["question_category"]
          created_at?: string
          id?: number
          is_active?: boolean
          question_text_en: string
          question_text_fr: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category?: Database["public"]["Enums"]["question_category"]
          created_at?: string
          id?: number
          is_active?: boolean
          question_text_en?: string
          question_text_fr?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      responses: {
        Row: {
          answer: boolean
          created_at: string
          id: number
          question_id: number
          user_id: string
        }
        Insert: {
          answer: boolean
          created_at?: string
          id?: number
          question_id: number
          user_id: string
        }
        Update: {
          answer?: boolean
          created_at?: string
          id?: number
          question_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "responses_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questionnaire"
            referencedColumns: ["id"]
          },
        ]
      }
      user_results: {
        Row: {
          career_id: number
          generated_at: string
          id: number
          rank: number
          score: number
          user_id: string
        }
        Insert: {
          career_id: number
          generated_at?: string
          id?: number
          rank: number
          score: number
          user_id: string
        }
        Update: {
          career_id?: number
          generated_at?: string
          id?: number
          rank?: number
          score?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_results_career_id_fkey"
            columns: ["career_id"]
            isOneToOne: false
            referencedRelation: "careers"
            referencedColumns: ["id"]
          },
        ]
      }
      user_career_interests: {
        Row: {
          user_id: string
          career_id: number
          interested: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          career_id: number
          interested: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          user_id?: string
          career_id?: number
          interested?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_career_interests_career_id_fkey"
            columns: ["career_id"]
            isOneToOne: false
            referencedRelation: "careers"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      user_yes_answers: {
        Row: {
          question_id: number | null
          user_id: string | null
        }
        Insert: {
          question_id?: number | null
          user_id?: string | null
        }
        Update: {
          question_id?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "responses_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questionnaire"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      career_localized: {
        Args: { p_lang: string }
        Returns: {
          description: string
          id: number
          job_outlook: Database["public"]["Enums"]["outlook_level"]
          teer: unknown
          title: string
        }[]
      }
      compute_career_scores: {
        Args: { p_user_id: string }
        Returns: {
          career_id: number
          teer: unknown
          title_en: string
          title_fr: string
          total_score: number
        }[]
      }
      set_career_interest: {
        Args: { p_career_id: number; p_interested: boolean }
        Returns: void
      }
    }
    Enums: {
      export_format: "pdf" | "csv"
      outlook_level: "poor" | "fair" | "good" | "very_good" | "excellent"
      question_category:
        | "social"
        | "technical"
        | "creative"
        | "organizational"
        | "outdoor"
        | "health"
        | "admin"
        | "it_network"
        | "cybersecurity"
        | "trades"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      export_format: ["pdf", "csv"],
      outlook_level: ["poor", "fair", "good", "very_good", "excellent"],
      question_category: [
        "social",
        "technical",
        "creative",
        "organizational",
        "outdoor",
        "health",
        "admin",
        "it_network",
        "cybersecurity",
        "trades",
      ],
    },
  },
} as const

