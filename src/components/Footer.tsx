import { getSiteInfo } from '@/lib/api';

export default async function Footer() {
  const siteInfo = await getSiteInfo();

  return (
    <footer className="bg-blue-950 text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">{siteInfo.name || 'ICT UNIMMA'}</h3>
          <p className="text-blue-200">{siteInfo.description || 'Information and Communication Technology'}</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Tautan Cepat</h4>
          <ul className="space-y-2 text-blue-200">
            <li><a href="/" className="hover:text-white transition-colors">Beranda</a></li>
            <li><a href="/posts" className="hover:text-white transition-colors">Berita Terkini</a></li>
            <li><a href="/layanan-ict" className="hover:text-white transition-colors">Layanan ICT</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Kontak</h4>
          <p className="text-blue-200">Universitas Muhammadiyah Magelang</p>
          <p className="text-blue-200">Email: ict@unimma.ac.id</p>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-blue-900 text-center text-blue-300">
        <p>&copy; {new Date().getFullYear()} {siteInfo.name || 'ICT UNIMMA'}. All rights reserved.</p>
      </div>
    </footer>
  );
}
