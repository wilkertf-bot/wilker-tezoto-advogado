import { useState } from 'react';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Serviços', href: '/servicos' },
    { label: 'O Escritório', href: '/escritorio' },
    { label: 'Áreas de Atuação', href: '/areas' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contato', href: '/contato' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container">
        {/* Logo Section */}
        <div className="flex justify-center py-6 border-b border-gray-200">
          <Link href="/">
            <a className="hover:opacity-80 transition-opacity">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663241351756/cbDJbnqRurqcTkSi.jpeg"
                alt="Wilker Tezoto Advogado"
                className="h-24 w-auto"
              />
            </a>
          </Link>
        </div>

        {/* Navigation Section */}
        <div className="flex items-center justify-between h-20">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a className="text-gray-700 hover:text-[#1a2847] font-medium transition-colors text-sm">
                  {link.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block ml-auto">
            <Link href="/contato">
              <a className="btn-primary text-sm">
                Agendar Consulta
              </a>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden ml-auto p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-200">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className="block py-2 px-0 text-gray-700 hover:text-[#1a2847] font-medium transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </Link>
            ))}
            <Link href="/contato">
              <a
                className="block mt-4 btn-primary text-center"
                onClick={() => setIsOpen(false)}
              >
                Agendar Consulta
              </a>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
