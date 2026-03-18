import { Home, Wrench, Replace, Droplets, Shield, Wind } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Instalação de Telhados',
    description: 'Construímos telhados completos com materiais de alta qualidade e acabamento impecável.'
  },
  {
    icon: Wrench,
    title: 'Reforma de Telhados',
    description: 'Reformamos e modernizamos telhados antigos, garantindo maior durabilidade e estética.'
  },
  {
    icon: Replace,
    title: 'Troca de Telhas',
    description: 'Substituímos telhas danificadas ou antigas por novas, com diversos modelos e cores disponíveis.'
  },
  {
    icon: Droplets,
    title: 'Conserto de Vazamentos',
    description: 'Identificamos e reparamos vazamentos rapidamente, evitando danos maiores à estrutura.'
  },
  {
    icon: Shield,
    title: 'Manutenção Preventiva',
    description: 'Realizamos inspeções e manutenções periódicas para prolongar a vida útil do seu telhado.'
  },
  {
    icon: Wind,
    title: 'Sistemas de Exaustão e Lazer',
    description: 'Projetamos e instalamos coifas, chaminés e exaustores de alta performance, além da construção de churrasqueiras sob medida para áreas gourmet.'
  }
];

export function Services() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-gray-900 mb-6">
            Nossos Serviços
          </h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-gray-50 border border-gray-200 rounded-lg p-6 sm:p-8 hover:shadow-xl hover:border-amber-500 transition-all duration-300 group"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-amber-500 rounded-lg flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-gray-900" />
                </div>
                <h3 className="text-xl sm:text-2xl text-gray-900 mb-3 sm:mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}