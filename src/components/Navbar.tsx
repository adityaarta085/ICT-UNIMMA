import Link from 'next/link';
import { getSiteInfo } from '@/lib/api';

export default async function Navbar() {
  const siteInfo = await getSiteInfo();

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center group">
            <div className="bg-blue-900 p-2 rounded-xl mr-3 group-hover:rotate-12 transition-transform duration-300">
              {siteInfo.site_icon_url ? (
                <img src={siteInfo.site_icon_url} alt="Logo" className="w-8 h-8" />
              ) : (
                <div className="w-8 h-8 flex items-center justify-center text-white font-bold">ICT</div>
              )}
            </div>
            <div>
              <div className="text-xl font-black text-blue-900 tracking-tight leading-none uppercase">ICT UNIMMA</div>
              <div className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase mt-1">Information Technology Center</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-1">
            {[
              { label: 'Beranda', href: '/' },
              { label: 'Berita', href: '/posts' },
              { label: 'Layanan', href: '/layanan-ict' },
              { label: 'Profil', href: '/profile-ict' },
              { label: 'Kontak', href: '/contact' }
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-5 py-2 text-sm font-bold text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all"
              >
                {item.label}
              </Link>
            ))}
            <div className="ml-4 pl-4 border-l border-gray-200">
              <Link href="https://unimma.ac.id" target="_blank" className="bg-blue-900 text-white text-xs font-bold px-6 py-2.5 rounded-full hover:bg-blue-800 transition-all shadow-lg shadow-blue-900/20">
                UNIMMA Main Site
              </Link>
            </div>
          </nav>

          <button className="lg:hidden p-2 text-gray-700 bg-gray-100 rounded-xl">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
