import original from './original-pages.json';

export type ContentItem = { type: string; text?: string; src?: string; alt?: string };
export type ContentBlock = { kind: string; items: ContentItem[] };
export const pages = original;
export const serviceLinks = [
  { slug: 'amazon-publishing', to: '/amazon-publishing', name: 'Amazon Publishing' },
  { slug: 'book-cover-designing', to: '/book-cover-designing', name: 'Book Cover Designing' },
  { slug: 'ebook-writing', to: '/ebook-writing', name: 'eBook Writing' },
  { slug: 'ghostwriting', to: '/ghostwriting', name: 'Ghostwriting' },
  { slug: 'marketing', to: '/marketing', name: 'Marketing' },
  { slug: 'web-design', to: '/web-design', name: 'Web Design' },
] as const;
export type ServiceSlug = (typeof serviceLinks)[number]['slug'];

export function pageHead(name: string, description: string) {
  const title = `${name} — New York’s Best Publisher`;
  return { meta: [
    { title }, { name: 'description', content: description },
    { property: 'og:title', content: title }, { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] };
}