import { Clock, FileCheck, Users, Award } from 'lucide-react';

const benefits = [
  {
    icon: Clock,
    title: 'Atendimento Rápido',
    description: 'Resposta rápida e agendamento flexível para atender suas necessidades.'
  },
  {
    icon: FileCheck,
    title: 'Orçamento sem Compromisso',
    description: 'Avaliação e orçamento detalhado sem nenhuma obrigação.'
  },
  {
    icon: Users,
    title: 'Profissionais Experientes',
    description: 'Equipe qualificada com mais de 30 anos de experiência em instalação de telhados e reformas.'
  },
  {
    icon: Award,
    title: 'Serviço de Qualidade',
    description: 'Materiais de alta qualidade e garantia.'
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-white mb-6">
            Por Que Nos Escolher?
          </h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="text-center group"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-gray-900" />
                </div>
                <h3 className="text-xl sm:text-2xl text-white mb-3 sm:mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}