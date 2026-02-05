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
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <img 
                src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/RDuscIyc4ixCpAIw2l9mhy-img-1_1770310630000_na1fn_aGVyby1iYW5uZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L1JEdXNjSXljNGl4Q3BBSXcybDltaHktaW1nLTFfMTc3MDMxMDYzMDAwMF9uYTFmbl9hR1Z5YnkxaVlXNXVaWEkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=F4na8-i27YmxfuT9YbPKxYoqWPpMKYyowhdqBR7y959YMaJ4yY5pQALNy9~9s1RQjtR~dov1WktApJgqN9H01bfWTIGxeoZxOihF7FE5tEw8I40FomynYs-rejhJArk6U-4ifNF1FbYhU1kcM1jMhMnv-ynT66YkAIlW85fzbHvrs8OeD5StmO2mulrmP5nL4QlSHpMc5M0vhur6SE8WxYzlvtWHeNvFM3saNw6s0cYYdUZJxQz4xNdGHiXRIlEBLw7OThsrg3cbsDgGVdlAarTWhVmd03OUxpJQwJ4~irE61nipnpXilVptk~YWcPzOnE2R-ORGqXeVt6ExaEcmeg__"
                alt="Wilker Tezoto Advogado"
                className="h-12 w-auto"
              />
            </a>
          </Link>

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
          <div className="hidden md:block">
            <Link href="/contato">
              <a className="btn-primary text-sm">
                Agendar Consulta
              </a>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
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
