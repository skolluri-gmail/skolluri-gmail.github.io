import { getCollection, type CollectionEntry } from 'astro:content';
import { TOPICS } from '../config';

export type Article = CollectionEntry<'articles'>;

export const KIND_LABEL: Record<string, string> = {
  essay: 'Essay',
  guide: 'Guide',
  note: 'Note',
};

export async function getArticles(): Promise<Article[]> {
  const all = await getCollection(
    'articles',
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getProjects() {
  const all = await getCollection('projects');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export function topicInfo(slug: string) {
  const known = TOPICS.find((t) => t.slug === slug);
  if (known) return known;
  return {
    slug,
    name: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    description: '',
  };
}

// Every configured topic plus any topic used by an article.
export function allTopicSlugs(articles: Article[]): string[] {
  const set = new Set<string>(TOPICS.map((t) => t.slug));
  articles.forEach((a) => set.add(a.data.topic));
  return [...set];
}

export function readingTime(entry: Article): number {
  if (entry.data.readingTime) return entry.data.readingTime;
  const words = (entry.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
