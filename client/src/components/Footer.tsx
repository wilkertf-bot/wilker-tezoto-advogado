import { Link } from 'wouter';
import { Instagram, MessageCircle, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a2847] text-white mt-20">
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Sobre */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Wilker Tezoto</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Assessoria jurídica personalizada, responsável e estratégica para proteger seus interesses.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors text-sm inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="text-gray-300 hover:text-white transition-colors text-sm inline-block">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/areas" className="text-gray-300 hover:text-white transition-colors text-sm inline-block">
                  Áreas de Atuação
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-white transition-colors text-sm inline-block">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-1 flex-shrink-0" />
                <a href="tel:+5511978960781" className="text-gray-300 hover:text-white transition-colors text-sm">
                  (11) 97896-0781
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  Praça Vieira do Couto, 90<br />
                  São Paulo, SP
                </span>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://wa.me/5511978960781"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href="https://www.instagram.com/wilker_tezoto_adv"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Wilker Tezoto Advogado. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-sm">
              OAB SP 411.063
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
