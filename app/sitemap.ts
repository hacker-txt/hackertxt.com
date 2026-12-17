import type { MetadataRoute } from 'next';
import { getDocumentationLinks } from '@/lib/docs';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    '/', '/generator', '/websites', '/partners', '/docs', '/privacy', '/security', '/terms',
    ...(await getDocumentationLinks()).map(({ slug }) => '/docs/' + slug),
  ];
  return paths.map(path => ({ url: new URL(path, 'https://hackertxt.com').href }));
}
