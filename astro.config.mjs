import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 1. Replace YOUR-USERNAME with your GitHub username.
// 2. If your repo is named YOUR-USERNAME.github.io, leave `base` as '/'.
//    If it has another name (say "site"), set base: '/site'.
// 3. When you connect a custom domain, change `site` to e.g. 'https://yourname.com'
//    and set base back to '/'.
export default defineConfig({
  site: 'https://skolluri-gmail.github.io',
  base: '/',
  integrations: [sitemap()],
});
