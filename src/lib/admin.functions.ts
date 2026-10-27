import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type PlaeSubmission = {
  id: string;
  answers: Record<string, string[]>;
  letter: string;
  created_at: string;
};

export const getPlaeSubmissions = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");
    const { data, error } = await context.supabase
      .from("plae_submissions")
      .select("id, answers, letter, created_at")
      .order("created_at", { ascending: false });
    if (error) throw new Error("could not load submissions");
    return (data ?? []) as PlaeSubmission[];
  });
