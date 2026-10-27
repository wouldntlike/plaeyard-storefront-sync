import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

export const submitQuiz = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) =>
    z
      .object({
        answers: z.record(z.string().max(200), z.array(z.string().max(100)).max(20)),
        plae: z.string().max(2000),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    // Anonymous insert: the plae_submissions table allows anyone to add a
    // row, but only admins can read them (enforced by database policies).
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const supabase = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
      auth: { persistSession: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
            h.delete("Authorization");
          }
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });
    const { error } = await supabase.from("plae_submissions").insert({
      answers: data.answers,
      letter: data.plae,
    });
    if (error) throw new Error("could not save submission");
    return { ok: true };
  });
