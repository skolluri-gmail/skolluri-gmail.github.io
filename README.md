# Personal site

An Astro site for writing about AI, engineering leadership and technology, with a projects section that links to GitHub. It deploys to GitHub Pages.

## 1. Fill in your details

| What | Where |
| --- | --- |
| Name, title, email, GitHub username, LinkedIn, about text | `src/config.ts` |
| Topics shown on the home page | `TOPICS` in `src/config.ts` |
| Your GitHub username in the site address | `site` in `astro.config.mjs` |
| Resume | save it as `public/resume.pdf` |
| Photo | put it in `public/` and swap the placeholder in `src/components/Portrait.astro` |

Search the project for `YOUR-USERNAME` and `[` to find every placeholder.

## 2. Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```sh
npm install
npm run dev
```

Open the address it prints (usually http://localhost:4321). The page reloads when you save a file.

`npm install` also creates a `package-lock.json` file. Keep it and commit it: the GitHub Pages deploy uses it.

## 3. Publish on GitHub Pages

1. Create an empty repo on GitHub. Naming it `YOUR-USERNAME.github.io` puts the site at `https://YOUR-USERNAME.github.io`.
   Any other name works too: set `base: '/repo-name'` in `astro.config.mjs`.
2. In the repo, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Push this project to the `main` branch:
   ```sh
   git init
   git add .
   git commit -m "First version of my site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
4. Open the **Actions** tab. When the "Deploy to GitHub Pages" run turns green, the site is live.

Every later `git push` to `main` republishes the site automatically.

## Adding content

**A new article:** add a Markdown file to `src/content/articles/`.

```md
---
title: "My new article"
summary: "One or two sentences shown on the cards."
topic: ai            # any topic name; a new one gets its own page automatically
kind: essay          # essay, guide or note
pubDate: 2026-12-01
draft: false         # true hides it from the live site
---

Your text, in Markdown.
```

**A new topic:** use a new `topic:` value in an article. To give it a nice name, description and a spot on the home page, add it to `TOPICS` in `src/config.ts`.

**A new project:** add a Markdown file to `src/content/projects/` (copy an existing one). `order` controls the sort. The home page shows the first three.

**A new standalone page** (for example "Speaking"): add `src/pages/speaking.astro`, copying the structure of `src/pages/about.astro`, then add a link in `src/layouts/Base.astro`.

**Images:** put them in `public/images/` and reference them as `/images/photo.jpg`.

## Using your own domain

1. Buy a domain and add it in **Settings > Pages > Custom domain**.
2. Create `public/CNAME` containing just your domain, for example `yourname.com`.
3. In `astro.config.mjs`, set `site: 'https://yourname.com'` and `base: '/'`.
4. Add the DNS records GitHub shows you at your domain registrar.

## Project layout

```
src/
  config.ts            your details and topics
  content/articles/    one Markdown file per article
  content/projects/    one Markdown file per project
  pages/               home, articles, topics, projects, about, 404, RSS
  components/          cards, art, avatar
  layouts/Base.astro   header, footer, page <head>
  styles/global.css    all the styling
public/                favicon, resume, images
.github/workflows/     the GitHub Pages deploy
```
