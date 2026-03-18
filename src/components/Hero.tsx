import { MessageCircle } from 'lucide-react';
import heroImage from 'figma:asset/6e7aee2b7b01c9d760ff2bc0ad3626633b3a150b.png';

export function Hero() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/554191909724?text=Olá, gostaria de solicitar um orçamento para telhados', '_blank');
  };

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Construção de telhados"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-4 sm:mb-6">
          ACH Calhas e Telhados
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-amber-400 mb-8 sm:mb-12 font-light">
          Especialista em reformas, instalação e consertos de telhados
        </p>
        <button
          onClick={handleWhatsAppClick}
          className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-600 text-gray-900 px-8 sm:px-10 py-4 sm:py-5 rounded-lg text-lg sm:text-xl transition-all duration-300 shadow-2xl hover:shadow-amber-500/50 hover:scale-105"
        >
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
          Solicitar Orçamento no WhatsApp
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}