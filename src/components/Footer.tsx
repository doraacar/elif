export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Elif İnşaat Dekorasyon</h3>
            <p className="text-gray-400 leading-relaxed">
              Profesyonel inşaat ve dekorasyon hizmetleriyle hayallerinizdeki yaşam alanlarını gerçeğe dönüştürüyoruz.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Hızlı Linkler</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-white transition-colors">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-white transition-colors">
                  Hizmetlerimiz
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-400 hover:text-white transition-colors">
                  Projelerimiz
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
                  İletişim
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">İletişim Bilgileri</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Telefon: +90 555 123 45 67</li>
              <li>E-posta: info@elifinsaat.com</li>
              <li>Adres: Örnek Mahallesi, İstanbul</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {currentYear} Elif İnşaat Dekorasyon. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
