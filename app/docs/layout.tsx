import { ReadingProgress } from '@/components/reading-progress';
import { DocSidebar } from '@/components/doc-sidebar';
import { getDocumentationLinks } from '@/lib/docs';

export default async function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const links = await getDocumentationLinks();

  return (
    <div className="container mx-auto px-4">
      <ReadingProgress />
      <div className="flex flex-col gap-8 pt-8 md:flex-row md:gap-12">
        <DocSidebar links={links} />
        <div className="min-w-0 md:flex-1 md:pb-16">
          <div className="prose prose-invert prose-blue max-w-none">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
