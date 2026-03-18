import image1 from 'figma:asset/590120ca063b80a636ef786b0f509f2343aab945.png';
import image2 from 'figma:asset/d749ca4e4b38bb142869ff885e4e6ee1e15e6cb9.png';
import image3 from 'figma:asset/958c91aec5de156a5579b889507b72e6a059dce8.png';
import image4 from 'figma:asset/96dd4ca1ba74260424023e97a11b5c4151f3f9ec.png';
import image5 from 'figma:asset/131d8ccc318918be3b95e534277e6c7847e3d495.png';
import image6 from 'figma:asset/3d1384bbb8707861d94dbe59a7d9b767d2c4bd4a.png';

const portfolioImages = [
  {
    url: image1,
    alt: 'Telhado residencial'
  },
  {
    url: image2,
    alt: 'Exaustores'
  },
  {
    url: image3,
    alt: 'Cobertura de policarbonato com proteção UV'
  },
  {
    url: image4,
    alt: 'Chaminés e exaustores'
  },
  {
    url: image5,
    alt: 'Churrasqueira completa com coifa e bancada em aço inox'
  },
  {
    url: image6,
    alt: 'Telhado residencial completo'
  }
];

export function Portfolio() {
  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-gray-900 mb-6">
            Trabalhos Realizados
          </h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {portfolioImages.map((image, index) => (
            <div
              key={index}
              className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-lg group cursor-pointer"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white p-4 sm:p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}