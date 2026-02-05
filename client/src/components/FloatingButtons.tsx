import { MessageCircle, Instagram } from 'lucide-react';

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/5511978960781"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center"
        aria-label="Contato via WhatsApp"
        title="Fale conosco no WhatsApp"
      >
        <MessageCircle size={24} />
      </a>

      {/* Instagram Button */}
      <a
        href="https://www.instagram.com/wilker_tezoto_adv"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center"
        aria-label="Visite nosso Instagram"
        title="Visite nosso Instagram"
      >
        <Instagram size={24} />
      </a>
    </div>
  );
}
