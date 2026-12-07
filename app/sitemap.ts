import type { MetadataRoute } from 'next';
import { MarkdownContentRepository } from '@/modules/content/infrastructure/markdown-content-repository';
import { queries, sanityClient } from '@/lib/sanity/client';

const BASE_URL = 'https://summitchronicles.com';

/** Public marketing pages (excludes studio, auth, API, and redirect-only routes). */
const STATIC_PATHS = [
  '',
  '/about',
  '/blog',
  '/connect',
  '/expeditions',
  '/media-kit',
  '/newsletter',
  '/partnerships',
  '/privacy',
  '/speaking',
  '/support',
  '/terms',
  '/training',
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));

  const repository = new MarkdownContentRepository();
  const { posts: markdownPosts } = await repository.listPublishedPosts();

  const slugToModified = new Map<string, Date>();
  for (const post of markdownPosts) {
    slugToModified.set(post.slug, new Date(post.date));
  }

  try {
    const documents = await sanityClient.fetch(queries.allPosts);
    for (const post of documents) {
      const slug = post.slug?.current;
      if (!slug) continue;
      const modified = new Date(post.publishedAt || post._updatedAt || now);
      const existing = slugToModified.get(slug);
      if (!existing || modified > existing) {
        slugToModified.set(slug, modified);
      }
    }
  } catch (error) {
    console.error('Sitemap: Sanity stories could not be loaded:', error);
  }

  const blogEntries: MetadataRoute.Sitemap = [...slugToModified.entries()].map(
    ([slug, lastModified]) => ({
      url: `${BASE_URL}/blog/${encodeURIComponent(slug)}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    })
  );

  return [...staticEntries, ...blogEntries];
}
