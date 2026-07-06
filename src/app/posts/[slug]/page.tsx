import { getPostBySlug } from '@/lib/api';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function PostDetail({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;

  return (
    <article className="pb-20">
      {/* Header */}
      <header className="bg-blue-900 text-white py-16 mb-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-blue-200 text-sm font-semibold mb-4 uppercase tracking-widest">Berita & Informasi</div>
          <h1
            className="text-3xl md:text-5xl font-extrabold leading-tight mb-6"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
          <div className="flex items-center text-blue-100 text-sm space-x-4">
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-2 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {new Date(post.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-2 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Admin ICT
            </span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 max-w-4xl">
        {featuredImage && (
          <div className="mb-12 rounded-3xl overflow-hidden shadow-2xl">
            <img src={featuredImage} alt={post.title.rendered} className="w-full h-auto" />
          </div>
        )}

        <div
          className="wp-content prose prose-lg max-w-none text-gray-800"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />

        <div className="mt-16 pt-8 border-t border-gray-200 flex justify-between items-center">
           <a href="/posts" className="text-blue-600 font-bold hover:underline">← Kembali ke Berita</a>
           <div className="flex space-x-4 opacity-50">
             <span>Share:</span>
             <span className="cursor-pointer hover:text-blue-600">FB</span>
             <span className="cursor-pointer hover:text-blue-400">TW</span>
             <span className="cursor-pointer hover:text-green-500">WA</span>
           </div>
        </div>
      </div>
    </article>
  );
}
