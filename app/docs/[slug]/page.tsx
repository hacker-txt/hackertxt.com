import { Metadata } from 'next';
import Markdown from 'markdown-to-jsx';
import { getDocumentationPage, getDocumentationLinks } from '@/lib/docs';
import { notFound } from 'next/navigation';

interface DocPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: DocPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { meta } = await getDocumentationPage(slug);
    return {
      title: `${meta.title} - hacker.txt Documentation`,
      description: meta.description || 'Documentation for the hacker.txt specification',
    };
  } catch {
    return {
      title: 'Not Found',
    };
  }
}

// This function needs to return all possible slug values
export async function generateStaticParams() {
  const links = await getDocumentationLinks();
  return [
    { slug: 'introduction' },
    { slug: 'directives' },
    { slug: 'testing-types' },
    { slug: 'multi-domain' },
    { slug: 'reporting' },
    ...links.map((link) => ({
      slug: link.slug,
    })),
  ];
}

const MarkdownComponents = {
  code: ({ children, ...props }: React.HTMLProps<HTMLElement>) => {
    return (
      <code {...props} className="bg-blue-950/50 rounded px-1.5 py-0.5 text-sm">
        {children}
      </code>
    );
  },
  pre: ({ children, ...props }: React.HTMLProps<HTMLPreElement>) => {
    return (
      <pre {...props} tabIndex={0} className="bg-blue-950/50 rounded-lg p-4 overflow-x-auto">
        {children}
      </pre>
    );
  },
};

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params;
  try {
    const { content } = await getDocumentationPage(slug);
    
    return (
      <article className="prose prose-invert prose-blue max-w-none">
        <Markdown options={{ 
          overrides: MarkdownComponents,
          wrapper: 'div'
        }}>
          {content}
        </Markdown>
      </article>
    );
  } catch {
    notFound();
  }
}