# CLAUDE.md: project context

This file carries over the context from the claude.ai chat where this site was designed and built. Read it first, then `README.md`.

## Who this is for

Sridevi Kolluri, Engineering Leader/Manager. This is her personal site for branding and marketing herself in job applications. She writes about **AI, engineering leadership and technology**, and may add more topics later.

She is **not a visual designer** and is new to terminals, Git and hosting. Explain steps in plain language, say what each command does before running it, and avoid jargon. Ask before doing anything hard to undo.

## Decisions already made

- **Look:** "Direction A, Editorial". Warm paper background (`#F4EEE3`), large Fraunces serif headlines, Inter body text, deep green (`#1F4D3F`) and orange (`#E8532B`, rust `#B83A12` for text) accents, a dark ink band (`#1B1A17`). Three directions were mocked up and she chose this one. It should feel polished and visual, not bland.
- **Pages:** Home, Writing (all articles), Article, Topics index, Topic page, Projects (with GitHub link), About (with experience and contact), 404, RSS feed, sitemap.
- **Stack:** Astro 5 with Markdown content collections. One Markdown file per article in `src/content/articles/` and per project in `src/content/projects/`. A new `topic:` value automatically gets its own topic page.
- **Hosting: GitHub Pages**, deployed by the GitHub Actions workflow in `.github/workflows/deploy.yml`. She considered S3 + CloudFront and chose GitHub Pages for simplicity. The site is plain static files, so moving later is easy.
- **Repo:** an empty GitHub repo named `<username>.github.io` (keeps `base: '/'` in `astro.config.mjs`).
- **Domain:** not decided. She asked about `.sh` names (for example `goldfi.sh`), but nothing is bought. If she chooses a custom domain later, follow the "Using your own domain" section of the README. Do not buy anything for her.

## Her details (already in `src/config.ts`)

- Name: Sridevi Kolluri
- Title: Engineering Leader/Manager
- Email: skolluri@gmail.com
- LinkedIn: https://www.linkedin.com/in/sridevikolluri
- The About text and "Why I write" text are a **draft** written without knowing her background. They avoid specific claims on purpose. Improve them once she shares specifics (years of experience, kinds of teams, results, current focus).

## Current state

- The code was written in a sandbox that **could not run `npm install` or the build**. It has never been built. The first job is `npm install`, `npm run dev` and `npm run build`, fixing whatever breaks (likely small Astro or TypeScript issues).
- GitHub username: **not given yet. Ask her.** `YOUR-USERNAME` still appears in `astro.config.mjs`, `src/config.ts`, the README and the three sample files in `src/content/projects/`. Replace it everywhere once she tells you.
- The three sample articles and three sample projects are placeholders. The Experience list and the three focus areas on the About page (`src/config.ts`) are placeholders. There is no photo (a placeholder avatar is used) and no `public/resume.pdf` yet.

## Suggested order of work

1. Run `npm install`, `npm run dev` and `npm run build`. Fix errors. Check every page and link, including the topic filter chips and project filter chips.
2. Ask for her GitHub username and replace `YOUR-USERNAME` everywhere.
3. Create the repo (`gh repo create <username>.github.io --public`), commit and push to `main`. She will need to run `gh auth login` first if the GitHub CLI is not signed in.
4. In the repo, Settings > Pages > Source: GitHub Actions. Confirm the "Deploy to GitHub Pages" workflow passes and the site loads at `https://<username>.github.io`.
5. Help her replace placeholders: photo, resume, experience, articles, projects.

## Rules of thumb

- Keep the Editorial look. Do not restyle unless she asks.
- Keep content in `src/config.ts` and the Markdown files rather than hard-coding it in pages.
- Do not invent facts about her (employers, years, achievements). Leave a clearly marked placeholder or ask.
- Never commit secrets. Do not push to GitHub, buy domains or change account settings without her explicit go-ahead.

## Design mockup (reference)

Interactive mockups of every page live in a private claude.ai design canvas: https://claude.ai/artifact/7vJ2iaWy63w1QV1P7msoNA (only she can open it). The built site follows the Direction A pages in that canvas.

## Progress log

Update this after each meaningful step so work survives an unexpected session end.

- 2026-12-01: Re-logged in. Nothing built yet; next step is `npm install`, `npm run dev`, `npm run build`.
- 2026-12-01: `npm install` and `npm run build` both succeed (13 pages, RSS, sitemap). npm audit reports 5 vulnerabilities (not yet reviewed). Next: preview with `npm run dev`, then ask for GitHub username.
- 2026-12-01: Added first real article src/content/articles/leading-teams-through-ai-change.md (topic: ai; summary and pubDate are drafts for her to confirm). Original file still at project root.
- 2026-12-01: Fixed two wording issues in the leading-teams article; holiday paragraph kept on purpose (publishing before holidays).
- 2026-12-01: Created my-articles/ (private writing library, git-ignored, see its README.txt). Publishing = copy to src/content/articles/ with frontmatter. Dev server was killed for low memory; restart only when asked.
- 2026-12-01: GitHub account = skolluri-gmail (already signed in via gh). Replaced YOUR-USERNAME in astro.config.mjs, src/config.ts, 3 sample projects. Repo not created yet; waiting for her go-ahead.
- 2026-12-01: Created PUBLIC repo https://github.com/skolluri-gmail/skolluri-gmail.github.io and pushed main. Next: she sets Settings > Pages > Source: GitHub Actions; confirm 'Deploy to GitHub Pages' workflow passes; site at https://skolluri-gmail.github.io.
- 2026-12-01: Pages source set to GitHub Actions; 'Deploy to GitHub Pages' passed; site LIVE at https://skolluri-gmail.github.io. (An earlier 'pages-build-deployment' failure was from before the source was switched; ignore.) CLAUDE.md edits since first push are not yet committed.
- 2026-12-01: She plans to register sridevikolluri.dev herself (not bought yet; do not buy). Once she confirms the domain: add public/CNAME with the domain, set site in astro.config.mjs, commit+push (with her OK), then she sets Settings > Pages > Custom domain + Enforce HTTPS. DNS: 4 A records (185.199.108-111.153) + www CNAME to skolluri-gmail.github.io.
- 2026-12-01: Photo at public/images/profile.jpg now used via SITE.photo in config.ts: Portrait.astro (small avatars) and About page arch. Home hero still has the abstract placeholder art. Not yet committed/pushed.
- 2026-12-04: Added src/content/articles/building-multi-agent-systems-in-production.md (topic: ai) from my-articles/Claude/; summary is a draft for her to confirm. Build passes (15 pages). Not committed/pushed.
