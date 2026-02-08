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
      title: 'Nova Lei de Proteção de Dados: O que Muda para Consumidores',
      excerpt: 'Entenda as novas regulamentações de privacidade e como elas afetam seus direitos como consumidor.',
      date: '7 de Fevereiro de 2026',
      category: 'Legislação',
      link: '#'
    },
    {
      id: 2,
      title: 'STF Reconhece Direito a Revisão de Pensão Alimentícia',
      excerpt: 'Supremo Tribunal Federal estabelece novo precedente sobre revisão de valores de pensão alimentícia em casos de mudança de circunstâncias.',
      date: '5 de Fevereiro de 2026',
      category: 'Jurisprudência',
      link: '#'
    },
    {
      id: 3,
      title: 'Multas de Trânsito: Novo Sistema de Pontuação em Discussão',
      excerpt: 'Governo federal discute reforma no sistema de pontuação de infrações de trânsito para motoristas.',
      date: '3 de Fevereiro de 2026',
      category: 'Direito de Trânsito',
      link: '#'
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
                    <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-2 hover:text-[#5b9bd5] transition-colors">
                      {item.title}
                    </h3>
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
