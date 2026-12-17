# Port4u project memory

## Current state

Port4u is a WordPress developer
portfolio built with Nuxt 4 and Laravel 12. The framework READMEs describe
starter projects. Use source and Git history to resolve stale release notes.

- `frontend/app/pages/index.vue` composes Home, Work (#projects), About and
  Expertise, Experience and Contact. Nuxt renders HTML on the server.
  Profile, skills, experience and projects come from `frontend/app/data/`.
  The case studies in `frontend/app/pages/projects/[slug].vue` and the sitemap
  both use projects.ts. Only Port4u is currently supported by a public artifact.
  The six earlier routes redirect to expertise. Keep unverified projects and
  conflicting dates out of public copy.
- `frontend/app/components/` contains the hero, background, navigation and UI.
  Global styles live in `frontend/app/assets/css/main.css`. The reveal and
  magnetic button directives use IntersectionObserver and pointer events.
  `frontend/app/composables/useScene.ts` shares one animation frame across
  visible scenes. The single work feature uses native vertical scrolling and
  restrained image parallax on desktop. Expertise uses an editorial layout.
- `backend/routes/api.php` defines the API. Trace requests through
  `backend/app/Http/`, Services and Repositories. ContactSection.vue calls
  useApi().submitContact through /api/v1/contact. Laravel stores submissions
  without emailing them. When delivery fails, visitors can open an email draft.
  The last live API check returned 502. Local tests use a temporary SQLite
  database. Education remains in the API but is hidden in the UI.
- `docker-compose.yml` coordinates nginx, Nuxt, Laravel, MySQL and Redis.
  Check `docker/nginx/default.conf` for routing and `docker/backend/entrypoint.sh`
  for startup migrations and seeding. Portfolio seeding skips populated projects.

## History

| Date | Decision and evidence |
| --- | --- |
| 2026-08-06 | v1.0.0 introduced Nuxt SSR, Laravel API and Docker deployment. |
| 2026-08-07 | v1.1.0 through v1.4.0 shifted to WordPress services, single-page navigation, an animated hero and static portfolio content so the page can render without a deployed API. |
| 2026-08-15 | v1.5.0 added light theme support, POR branding and startup fixes to preserve seeded data across restarts. |
| 2026-08-20 | v1.5.1 removed Education from view while retaining the data contract. v1.5.2 reverted the contact form to a centered details card (`26d4333`). |
| 2026-08-22 | After the last changelog entry, skills were redesigned, footer social icons removed and seed data synchronized. `de4c9fc` sets freelance support in 2024, freelance development in 2025 and Pageone247 from January 2026 onward. This supersedes the v1.5.0 start date. |
| 2026-12-17 | Added AGENTS.md and the project model router under .codex/agents/. Reviewed all four existing Markdown files against source and Git history. |
| 2026-12-17 | Redesigned the Nuxt homepage, restored six project case studies and reconnected the Laravel form. Artwork is in frontend/public/images. Verified local SQLite submissions, Laravel tests, Nuxt checks and Chrome interactions. The résumé and homepage list different phone numbers. Confirm the preferred number before publication. |
| 2026-12-17 | Added layered hero artwork, a horizontal project showcase, pinned biography, orbital skills and a full-screen contact section. Verified scroll positions, keyboard focus, reduced motion, route cleanup and local form delivery in Chrome. |
| 2026-12-17 | The homepage uses ridge-mask.svg to show only the rocky foreground. Projects, About and My toolkit share IconOrbit.vue. Individual case studies retain their galleries. |
| 2026-12-17 | Audited public content against the résumé and Port4u source. Consolidated navigation, featured Port4u with a screenshot, redirected six former case studies and revised the résumé. Pageone247 is shown without a start year pending confirmation. Aligned fresh Laravel seed data with the audited content. |
