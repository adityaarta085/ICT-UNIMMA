import { getPageBySlug } from '@/lib/api';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function GenericPage({ params }: PageProps) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  return (
    <article className="pb-20">
      <header className="bg-gray-100 py-16 border-b border-gray-200 mb-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1
            className="text-4xl md:text-5xl font-black text-gray-900 leading-tight"
            dangerouslySetInnerHTML={{ __html: page.title.rendered }}
          />
        </div>
      </header>

      <div className="container mx-auto px-4 max-w-4xl">
        <div
          className="wp-content prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: page.content.rendered }}
        />
      </div>
    </article>
  );
}
