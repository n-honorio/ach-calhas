import { MessageCircle, Phone } from 'lucide-react';

export function Contact() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/554191909724?text=Olá, gostaria de solicitar um orçamento para telhados', '_blank');
  };

  return (
    <section className="py-16 sm:py-20 bg-amber-500">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Phone className="w-12 h-12 sm:w-16 sm:h-16 text-gray-900 mx-auto mb-6" />
        <h2 className="text-3xl sm:text-4xl md:text-5xl text-gray-900 mb-4 sm:mb-6">
          Fale Conosco
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-800 mb-8 sm:mb-10">
          Fale conosco e solicite um orçamento rápido.
        </p>
        <button
          onClick={handleWhatsAppClick}
          className="inline-flex items-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-8 sm:px-12 py-4 sm:py-6 rounded-lg text-lg sm:text-xl transition-all duration-300 shadow-2xl hover:scale-105"
        >
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
          Entrar em Contato pelo WhatsApp
        </button>
      </div>
    </section>
  );
}