import { User as SupabaseUser } from "@supabase/supabase-js";

export type User = SupabaseUser;

export type AuthState = {
  user: User | null;
  loading: boolean;
  error: Error | null;
};
