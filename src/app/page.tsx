import { getPages, getSiteInfo } from '@/lib/api';
import Link from 'next/link';

export default async function Home() {
  const [pages, siteInfo] = await Promise.all([
    getPages(6),
    getSiteInfo()
  ]);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
          </svg>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black mb-6 animate-fade-in uppercase tracking-tight">
            {siteInfo.name || 'ICT UNIMMA'}
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10 font-medium">
            {siteInfo.description || 'Pusat Layanan Teknologi Informasi dan Komunikasi Universitas Muhammadiyah Magelang'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/layanan-ict" className="bg-white text-blue-900 px-10 py-4 rounded-full font-black hover:bg-blue-50 transition-all shadow-xl hover:-translate-y-1 active:translate-y-0">
              LAYANAN KAMI
            </Link>
            <Link href="/profile-ict" className="border-2 border-white/30 backdrop-blur-sm text-white px-10 py-4 rounded-full font-black hover:bg-white hover:text-blue-900 transition-all hover:-translate-y-1 active:translate-y-0">
              TENTANG KAMI
            </Link>
          </div>
        </div>
      </section>

      {/* Pages / Features Section */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase">Informasi & Layanan</h2>
            <div className="h-2 w-24 bg-blue-600 mt-3 rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pages.length > 0 ? pages.map((page: any) => (
            <article key={page.id} className="bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 group flex flex-col h-full">
              <div className="p-8 flex flex-col flex-grow">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 2 0 01.707.293l5.414 5.414a1 2 0 01.293.707V19a2 2 0 01-2 2z" />
                   </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  <Link href={`/${page.slug}`} dangerouslySetInnerHTML={{ __html: page.title.rendered }} />
                </h3>
                <div
                  className="text-gray-600 text-sm line-clamp-3 mb-8 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: page.excerpt.rendered || 'Klik untuk melihat detail informasi mengenai layanan ini.' }}
                />
                <div className="mt-auto">
                  <Link href={`/${page.slug}`} className="inline-flex items-center text-blue-600 font-black text-sm uppercase tracking-wider hover:translate-x-2 transition-transform">
                    Selengkapnya
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          )) : (
            <p className="col-span-full text-center py-20 text-gray-500 font-medium">Belum ada konten untuk ditampilkan.</p>
          )}
        </div>
      </section>

      {/* ICT Services Highlight */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 uppercase">Layanan ICT Utama</h2>
            <p className="text-lg text-gray-600">Komitmen kami untuk memberikan dukungan teknologi terbaik bagi seluruh civitas akademika UNIMMA.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: 'Infrastruktur Jaringan',
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                ),
                desc: 'Pengelolaan konektivitas internet berkecepatan tinggi dan jaringan intranet yang aman di seluruh area kampus.'
              },
              {
                title: 'Sistem Informasi',
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                desc: 'Pengembangan ekosistem aplikasi digital untuk mendukung administrasi, pembelajaran, dan riset.'
              },
              {
                title: 'Support & Security',
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                desc: 'Layanan bantuan teknis responsif dan perlindungan data untuk menjamin kelangsungan operasional digital.'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-12 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 text-center flex flex-col items-center group">
                <div className="text-blue-600 mb-8 p-4 bg-blue-50 rounded-2xl group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
