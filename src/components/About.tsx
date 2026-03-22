import { Award, Users, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-6">
              Hakkımızda
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Elif İnşaat Dekorasyon olarak, sektördeki uzun yıllara dayanan deneyimimiz ve
              profesyonel ekibimizle müşterilerimize en kaliteli hizmeti sunuyoruz.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Modern teknolojileri ve en iyi malzemeleri kullanarak, her projede mükemmellik
              standardını yakalamayı hedefliyoruz. Müşteri memnuniyeti bizim için en önemli değerdir.
            </p>

            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle2 className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={24} />
                <p className="text-slate-700">Profesyonel ve deneyimli ekip</p>
              </div>
              <div className="flex items-start">
                <CheckCircle2 className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={24} />
                <p className="text-slate-700">Kaliteli malzeme ve işçilik garantisi</p>
              </div>
              <div className="flex items-start">
                <CheckCircle2 className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={24} />
                <p className="text-slate-700">Zamanında teslim</p>
              </div>
              <div className="flex items-start">
                <CheckCircle2 className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={24} />
                <p className="text-slate-700">Rekabetçi fiyatlar</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4">
                <Award className="text-blue-600" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-800 mb-2">15+</h3>
              <p className="text-slate-600">Yıllık Deneyim</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4">
                <Users className="text-blue-600" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-800 mb-2">500+</h3>
              <p className="text-slate-600">Mutlu Müşteri</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
