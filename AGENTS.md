<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Public storefront routes render the shared coming-soon gate (email signup + password unlock) unless the `STORE_IS_LIVE` env var is "true". The password is the `SITE_PASSWORD` env var. Vercel preview URLs skip the gate; add `?gate=on` to see the locked view there (`?gate=off` to undo).
- Header search uses live Shopify products and a public-page keyword index in `src/lib/site-search.ts`; keep matching logic separate from the dialog so search can be tested without rendering and no product catalog is hardcoded.
- Find-your-plae questionnaire submissions are anonymous and stored in `public.plae_submissions` via `src/lib/quiz.functions.ts` (never Klaviyo — Klaviyo is newsletter-only). Admin reads go through `src/lib/admin.functions.ts`, which checks `has_role(auth.uid(), 'admin')`; the dashboard lives at `/admin` under `_authenticated/`. Admin access is granted by inserting into `public.user_roles`.
