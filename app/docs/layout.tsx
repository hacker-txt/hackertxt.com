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
      {/* Mobile Layout - Stack vertically */}
      <div className="md:hidden flex flex-col gap-8 pt-8">
        <DocSidebar links={links} />
        <div className="prose prose-invert prose-emerald max-w-none">
          {children}
        </div>
      </div>

      {/* Desktop Layout - Side by side */}
      <div className="hidden md:flex gap-12 pt-8">
        <DocSidebar links={links} />
        <div className="flex-1 min-w-0 pb-16">
          <div className="prose prose-invert prose-emerald max-w-none">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}