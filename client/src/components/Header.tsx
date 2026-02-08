import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScroll, setHasScroll] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setHasScroll(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    return location === href || location.startsWith(href + '/');
  };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Serviços', href: '/servicos' },
    { label: 'O Escritório', href: '/escritorio' },
    { label: 'Áreas de Atuação', href: '/areas-atuacao' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contato', href: '/contato' },
  ];

  return (
    <header className={`bg-white border-b border-gray-200 sticky top-0 z-50 transition-shadow duration-300 ${
      hasScroll ? 'shadow-lg' : 'shadow-sm'
    }`}>
      <div className="container">
        {/* Logo Section */}
        <div className="flex justify-center py-1 border-b border-gray-200">
          <Link href="/">
            <img 
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663241351756/cbDJbnqRurqcTkSi.jpeg"
              alt="Wilker Tezoto Advogado"
              className="h-72 w-auto hover:scale-110 transition-transform duration-300 cursor-pointer"
            />
          </Link>
        </div>

        {/* Navigation Section */}
        <div className="flex items-center justify-between h-20">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={`font-medium transition-colors text-sm ${
                  isActive(link.href)
                    ? 'text-[#5b9bd5] font-bold'
                    : 'text-gray-700 hover:text-[#1a2847]'
                }`}>
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block ml-auto">
            <Link href="/contato">
              <span className="btn-primary text-sm inline-block">
                Agendar Consulta
              </span>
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
                <span
                  className="block py-2 px-0 text-gray-700 hover:text-[#1a2847] font-medium transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <Link href="/contato">
              <span
                className="block mt-4 btn-primary text-center"
                onClick={() => setIsOpen(false)}
              >
                Agendar Consulta
              </span>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
