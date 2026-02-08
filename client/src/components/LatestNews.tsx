import { Link } from 'wouter';
import { ArrowRight, Calendar, Briefcase } from 'lucide-react';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  link: string;
}

export default function LatestNews() {
  const newsItems: NewsItem[] = [
    {
      id: 1,
      title: 'Direitos do Consumidor: O que você precisa saber',
      excerpt: 'Conheça seus direitos fundamentais como consumidor e saiba como se proteger contra práticas abusivas.',
      date: '15 de Janeiro de 2026',
      category: 'Direito do Consumidor',
      link: '/blog/direitos-consumidor'
    },
    {
      id: 2,
      title: 'Infrações de Trânsito: Como se Defender',
      excerpt: 'Conheça seus direitos como motorista e saiba como recorrer adequadamente de infrações de trânsito.',
      date: '8 de Fevereiro de 2026',
      category: 'Direito de Trânsito',
      link: '/blog/transito-defesa'
    },
    {
      id: 3,
      title: 'Golpes Digitais e Fraudes Bancárias: Seus Direitos e Proteção',
      excerpt: 'Entenda a responsabilidade dos bancos, seus direitos como consumidor e como se proteger de fraudes.',
      date: '8 de Fevereiro de 2026',
      category: 'Direito do Consumidor',
      link: '/blog/golpes-digitais'
    }
  ];

  return (
    <section className="section-py bg-gray-50">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1a2847] mb-4">
              Últimas Notícias Jurídicas
            </h2>
            <p className="text-gray-600 text-lg">
              Mantenha-se atualizado com as principais mudanças na legislação e jurisprudência
            </p>
          </div>

          <div className="space-y-6">
            {newsItems.map((item) => (
              <article
                key={item.id}
                className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-grow">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5b9bd5] bg-blue-50 px-3 py-1 rounded-full">
                        <Briefcase size={14} />
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                        <Calendar size={14} />
                        {item.date}
                      </span>
                    </div>
                    <Link
                      href={item.link}
                      className="font-serif text-xl font-bold text-[#1a2847] mb-2 hover:text-[#5b9bd5] transition-colors cursor-pointer block"
                    >
                      {item.title}
                    </Link>
                    <p className="text-gray-600 text-justify leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                  <Link
                    href={item.link}
                    className="flex-shrink-0 text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors whitespace-nowrap mt-4 md:mt-0"
                  >
                    Saiba Mais
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Acompanhe nosso blog para análises detalhadas e orientações jurídicas
            </p>
            <Link
              href="/blog"
              className="inline-block bg-[#1a2847] hover:bg-[#0f1a2e] text-white font-bold py-3 px-8 rounded transition-colors"
            >
              Ir para o Blog
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
