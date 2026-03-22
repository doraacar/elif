import { Building2, Hammer, Grid3x3, Paintbrush, Mountain, Sofa } from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: 'İnşaat',
    description: 'Temel atımından teslime kadar profesyonel inşaat hizmetleri sunuyoruz.',
  },
  {
    icon: Hammer,
    title: 'Tadilat',
    description: 'Evinizi veya işyerinizi modernize eden kapsamlı tadilat çözümleri.',
  },
  {
    icon: Grid3x3,
    title: 'Seramik Uygulama',
    description: 'Uzman ekibimizle kusursuz seramik ve fayans uygulama hizmetleri.',
  },
  {
    icon: Paintbrush,
    title: 'Alçı & Boya',
    description: 'Profesyonel alçı ve boya işleriyle mekanlarınıza yeni bir görünüm.',
  },
  {
    icon: Mountain,
    title: 'Doğal Taş Uygulama',
    description: 'Mermer, granit ve doğal taş uygulamalarıyla estetik ve dayanıklılık.',
  },
  {
    icon: Sofa,
    title: 'Dekorasyon',
    description: 'İç mekan tasarımı ve dekorasyon danışmanlığı ile hayalinizdeki yaşam alanı.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Hizmetlerimiz
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Geniş hizmet yelpazemizle tüm inşaat ve dekorasyon ihtiyaçlarınıza çözüm sunuyoruz
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-lg mb-6">
                <service.icon className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
