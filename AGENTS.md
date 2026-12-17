# Port4u project instructions

Read MEMORY.md before planning. Check the working tree and relevant source before editing.
Preserve unrelated changes. Never copy secrets from environment files into documentation.

## Choose a model for each task

Apply this table directly. When asked for a separate routing decision, use
the project agent `portfolio_router`. Respect the user's explicit model and effort.

| Task | Preferred model | Effort |
| --- | --- | --- |
| Copy, docs, small isolated style fixes | gpt-6-luna | low |
| Routine Vue, TypeScript, PHP, tests or a bounded bug | gpt-6.2-sol | medium |
| Screenshot comparison or browser interaction as the main task | gpt-6.1-terra | medium |
| Ambiguous failures, migrations, authentication, architecture or coupled changes across layers | gpt-6.3-astra | high |

Choose by the hardest consequential part of the request. For example, a color edit in
AppBackground.vue is small, but debugging hydration and animation cleanup together
may need deeper reasoning. Reassess when evidence changes the scope.

Check available models and effort levels when possible. Use an available equivalent
or inherit the session default if the preference is unavailable. For authorized
delegation with model overrides, pass the choice to the worker and give it the
task, relevant paths and checks. Otherwise work in the current session. Never
claim a switch without confirmation. Avoid spawning an agent just to read this table.

## Working conventions

- Start homepage changes in `frontend/app/pages/index.vue`. Check anchors in the navbar and footer when sections change.
- For visual changes check mobile and desktop, light and dark themes, and reduced motion. Clean up animation listeners on unmount.
- Compare shared content with `backend/config/portfolio.php` and `backend/database/seeders/PortfolioSeeder.php`. Keep intended mirrors aligned. Seeder edits alone do not update existing installations.
- From `frontend/` run `npm run typecheck`, `npm run lint` and `npm run build` for frontend changes.
- From `backend/` run `php artisan test` and `./vendor/bin/pint --test` for PHP changes. Use an isolated test database.
- For Compose edits run `docker compose config --quiet` at the root. Report checks skipped or blocked.

## Maintain memory

After a durable behavior, architecture or workflow change, refresh the current
state in MEMORY.md and append a dated history entry with the decision, affected
paths and verification. Include a commit only if it exists. Keep release details
in CHANGELOG.md. Skip transient task notes and routine no-change reviews.
