import { getPosts } from '@/lib/api';
import Link from 'next/link';

export default async function PostsList() {
  const posts = await getPosts(20);

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <header className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black text-blue-900 mb-6">Berita & Informasi</h1>
          <div className="h-1.5 w-24 bg-blue-600 rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-gray-600">Kumpulan kabar terbaru, pengumuman, dan artikel teknologi dari Pusat ICT Universitas Muhammadiyah Magelang.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post: any) => (
            <article key={post.id} className="bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full group overflow-hidden">
              {post._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
                <div className="relative aspect-[16/10] overflow-hidden">
                   <img
                    src={post._embedded['wp:featuredmedia'][0].source_url}
                    alt={post.title.rendered}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              )}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center text-xs font-bold text-blue-600 uppercase tracking-widest mb-4">
                   <span className="bg-blue-50 px-3 py-1 rounded-full">
                     {new Date(post.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                   </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
                  <Link href={`/posts/${post.slug}`} dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                </h3>
                <div
                  className="text-gray-600 text-sm line-clamp-3 mb-6 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                />
                <div className="mt-auto pt-6 border-t border-gray-50">
                  <Link href={`/posts/${post.slug}`} className="text-blue-600 font-bold inline-flex items-center group/btn">
                    Lanjutkan Membaca
                    <svg className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
