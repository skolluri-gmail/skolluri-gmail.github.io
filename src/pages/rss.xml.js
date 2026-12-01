import rss from '@astrojs/rss';
import { SITE, withBase } from '../config';
import { getArticles } from '../lib/content';

export async function GET(context) {
  const articles = await getArticles();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.summary,
      pubDate: a.data.pubDate,
      link: withBase(`/articles/${a.id}/`),
    })),
  });
}
