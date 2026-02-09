import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import Breadcrumb from '@/components/Breadcrumb';

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: 'Superendividamento: Repactuação de Dívidas e Proteção Judicial',
      date: '8 de Fevereiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Entenda seus direitos quando endividado e como o Judiciário protege consumidores em situação de superendividamento.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=1920&fit=crop',
      link: '/blog/superendividamento-novo'
    },
    {
      id: 2,
      title: 'Divórcio: Tudo o que você precisa saber',
      date: '10 de Janeiro de 2026',
      category: 'Direito de Família',
      excerpt: 'Guia completo sobre divórcio consensual e litigioso, partilha de bens e direitos dos filhos.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=1920&fit=crop',
      link: '/blog/divorcio-novo'
    },
    {
      id: 3,
      title: 'Pensão Alimentícia: Direitos e Deveres',
      date: '12 de Janeiro de 2026',
      category: 'Direito de Família',
      excerpt: 'Entenda como funciona a pensão alimentícia, quem tem direito e como calcular o valor justo.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=1920&fit=crop',
      link: '/blog/pensao-alimenticia-novo'
    },
    {
      id: 4,
      title: 'Infrações de Trânsito: Como se defender',
      date: '05 de Janeiro de 2026',
      category: 'Direito de Trânsito',
      excerpt: 'Saiba como recorrer de infrações de trânsito e proteger seus direitos como motorista.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=1920&fit=crop',
      link: '/blog/transito-defesa'
    },
    {
      id: 5,
      title: 'Guarda de Filhos: Compartilhada, Unilateral e suas Diferenças',
      date: '15 de Janeiro de 2026',
      category: 'Direito de Família',
      excerpt: 'Entenda os tipos de guarda, direitos e deveres dos pais, e como a lei protege os interesses das crianças.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=1920&fit=crop',
      link: '/blog/guarda'
    },
    {
      id: 6,
      title: 'Inteligência Artificial e Direitos do Consumidor: Proteção na Era Digital',
      date: '8 de Fevereiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Como a lei protege o consumidor no uso de IA e quais são seus direitos em transações digitais.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=1920&fit=crop',
      link: '/blog/consumidor'
    },
    {
      id: 7,
      title: 'Multas de Trânsito: Como Recorrer e Proteger Seus Direitos',
      date: '8 de Fevereiro de 2026',
      category: 'Direito de Trânsito',
      excerpt: 'Guia completo sobre infrações de trânsito, direitos do motorista e estratégias para contestar multas.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=1920&fit=crop',
      link: '/blog/transito'
    },
    {
      id: 8,
      title: 'Direito Preventivo: A Importância de se Precaver Juridicamente',
      date: '8 de Fevereiro de 2026',
      category: 'Direito Preventivo',
      excerpt: 'Entenda por que antecipar problemas jurídicos é mais eficaz e econômico do que lidar com conflitos já instalados.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=1920&fit=crop',
      link: '/blog/preventivo'
    },
    {
      id: 9,
      title: 'Golpes Digitais e Fraudes Bancárias: Seus Direitos e Proteção',
      date: '8 de Fevereiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Entenda a responsabilidade dos bancos, seus direitos como consumidor e como se proteger de fraudes.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=1920&fit=crop',
      link: '/blog/golpes-digitais'
    },
    {
      id: 10,
      title: 'Direitos do Consumidor: O que você precisa saber',
      date: '15 de Janeiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Conheça seus direitos fundamentais como consumidor e saiba como se proteger contra práticas abusivas.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=1920&fit=crop',
      link: '/blog/direitos-consumidor'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Blog' }
      ]} />

      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Blog Jurídico</h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Artigos informativos e educativos sobre direito e questões jurídicas
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="section-py bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article key={article.id} className="card-depth overflow-hidden flex flex-col">
                {/* Image */}
                <div className="h-48 overflow-hidden bg-gray-200">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Category */}
                  <span className="inline-block text-xs font-semibold text-[#5b9bd5] bg-blue-50 px-3 py-1 rounded-full mb-3 w-fit">
                    {article.category}
                  </span>

                  {/* Date */}
                  <p className="text-sm text-gray-500 mb-3">
                    {article.date}
                  </p>

                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3 leading-tight">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                    {article.excerpt}
                  </p>

                  {/* Read More Link */}
                  <Link href={article.link} className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                    Leia Mais
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="btn-outline">
              Carregar Mais Artigos
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white">
        <div className="container text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Tem uma Dúvida?
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e esclareça suas questões jurídicas
          </p>
          <Link href="/contato" className="btn-secondary inline-flex items-center gap-2">
            Agendar Consulta
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
