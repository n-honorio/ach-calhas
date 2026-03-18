import { Phone, MessageCircle, MapPin } from 'lucide-react';

export function Footer() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/554191909724', '_blank');
  };

  return (
    <footer className="bg-gray-900 text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 mb-8 sm:mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl sm:text-3xl text-amber-500 mb-4">
              ACH Calhas e Telhados
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Especialista em reformas, instalação e consertos de telhados com atendimento 
              rápido e profissional.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg sm:text-xl mb-4">Contato</h4>
            <div className="space-y-3">
              <a 
                href="tel:+554191909724" 
                className="flex items-center gap-3 text-gray-400 hover:text-amber-500 transition-colors"
              >
                <Phone className="w-5 h-5" />
                (41) 9190-9724
              </a>
              <button
                onClick={handleWhatsAppClick}
                className="flex items-center gap-3 text-gray-400 hover:text-amber-500 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </button>
            </div>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="text-lg sm:text-xl mb-4">Área de Atendimento</h4>
            <div className="flex items-start gap-3 text-gray-400">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <p>Curitiba e Região Metropolitana</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} ACH Calhas e Telhados. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}