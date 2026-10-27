import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const submitQuiz = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) =>
    z
      .object({
        email: z.string().trim().email().max(255),
        answers: z.record(z.string().max(200), z.array(z.string().max(100)).max(20)),
        plae: z.string().max(2000),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { sendToKlaviyo } = await import("./klaviyo.server");
    const extra: Record<string, unknown> = {
      find_your_plae_submitted_at: new Date().toISOString(),
      find_your_plae_what_is_plae: data.plae,
    };
    for (const [q, opts] of Object.entries(data.answers)) {
      extra[`find_your_plae: ${q}`] = opts.join(", ");
    }
    const res = await sendToKlaviyo(data.email, ["find-your-plae", "newsletter"], extra);
    return { ok: res.ok };
  });
