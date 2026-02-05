import { Link } from 'wouter';
import { ArrowRight, Users, Shield, Briefcase, Scale } from 'lucide-react';

export default function Home() {
  const services = [
    {
      title: 'Direito Civil',
      description: 'Contratos, responsabilidade civil, indenizações e questões patrimoniais',
      icon: Briefcase,
      href: '/areas#civil'
    },
    {
      title: 'Direito de Família',
      description: 'Divórcio, guarda, alimentos, partilha de bens e sucessão',
      icon: Users,
      href: '/areas#familia'
    },
    {
      title: 'Direito do Consumidor',
      description: 'Proteção de direitos, reclamações e defesa em ações consumeristas',
      icon: Shield,
      href: '/areas#consumidor'
    },
    {
      title: 'Direito de Trânsito',
      description: 'Infrações, multas, cassação de CNH e acidentes de trânsito',
      icon: Scale,
      href: '/areas#transito'
    },
    {
      title: 'Direito Preventivo',
      description: 'Consultoria estratégica para antecipar e evitar conflitos',
      icon: Shield,
      href: '/areas#preventivo'
    }
  ];

  const differentials = [
    {
      title: 'Atendimento Direto',
      description: 'Você fala diretamente com o advogado, sem intermediários'
    },
    {
      title: 'Análise Individualizada',
      description: 'Cada caso é único e merece uma estratégia personalizada'
    },
    {
      title: 'Comunicação Clara',
      description: 'Transparência total sobre os procedimentos e prazos'
    }
  ];

  const values = [
    {
      title: 'Ética Profissional',
      description: 'Atuação baseada nos mais altos padrões éticos da profissão'
    },
    {
      title: 'Proteção de Direitos',
      description: 'Defesa rigorosa dos seus interesses jurídicos'
    },
    {
      title: 'Soluções Seguras',
      description: 'Estratégias comprovadas e fundamentadas na lei'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#5b9bd5] rounded-full blur-3xl"></div>
        </div>
        
        <div className="container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 leading-tight">
                Seu Direito, Nossa Estratégia
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Assessoria jurídica personalizada, responsável e estratégica para proteger seus interesses
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contato">
                  <a className="btn-primary inline-flex items-center justify-center gap-2">
                    Agende uma Consulta
                    <ArrowRight size={20} />
                  </a>
                </Link>
                <a
                  href="https://wa.me/5511978960781"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-white border-white hover:bg-white hover:text-[#1a2847] inline-flex items-center justify-center gap-2"
                >
                  Fale com um Advogado
                </a>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/RDuscIyc4ixCpAIw2l9mhy-img-2_1770310630000_na1fn_bGF3eWVyLXBvcnRyYWl0.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L1JEdXNjSXljNGl4Q3BBSXcybDltaHktaW1nLTJfMTc3MDMxMDYzMDAwMF9uYTFmbl9iR0YzZVdWeUxYQnZjblJ5WVdsMC5wbmc_eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=gFkeo~fWvSgnPJPyYGZk3yLGZoDqdaoTOxLChccZDLug71aIGerefK~fz~4DbWzcT9uagpeEeu7XqUiXQqErrp9hzHSoKh4Pu8tf916u5fqS3dzpbDTxqPvrcpkSS6pnWjogKdWzOzg-lw1lzCsXmoFGBtzD98Kvm4Bmy8qUyeLkp4ZXOi13BwvRb82CCVVHCquaJjvc-xaRj0AjygrI4ydABgld1txa4N81vWVXUVQsK4D6m35UWYvHlbXb2aDyLG-1nCLbp0T5FjgcwydAGhCIqkMHP6q1KX~V72lDESfgXDWaJBObhjrVH1TzLBvj9DCdVpYWSSknbqfuXd-8sw__"
                alt="Advogado profissional"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Como Atuamos Section */}
      <section className="section-py bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-[#1a2847]">
              Como Atuamos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Atuação próxima, responsável e estratégica. Cada caso é analisado individualmente, com orientação clara desde o primeiro contato.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {differentials.map((item, index) => (
              <div key={index} className="card-depth p-8">
                <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nosso Compromisso Section */}
      <section className="section-py bg-[#f9fafb]">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-[#1a2847]">
              Nosso Compromisso
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oferecer atendimento humano, ético e responsável, com foco na proteção dos direitos do cliente
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((item, index) => (
              <div key={index} className="card-depth p-8 bg-white">
                <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Áreas de Atuação Section */}
      <section className="section-py bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-[#1a2847]">
              Áreas de Atuação
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experiência em diversas especialidades jurídicas para atender suas necessidades
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link key={index} href={service.href}>
                  <a className="card-depth p-8 hover:border-[#5b9bd5] border-2 border-transparent transition-all">
                    <div className="flex items-start gap-4">
                      <Icon size={32} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-2">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </a>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="section-py bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white">
        <div className="container text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Pronto para Proteger Seus Direitos?
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e agende uma consulta com o advogado
          </p>
          <Link href="/contato">
            <a className="btn-secondary inline-flex items-center gap-2">
              Agendar Consulta
              <ArrowRight size={20} />
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
