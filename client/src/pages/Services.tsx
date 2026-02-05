import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Direito Civil',
      description: 'O Direito Civil é a base do ordenamento jurídico, regulando as relações entre pessoas, contratos, propriedade e responsabilidade.',
      specialties: [
        'Elaboração e análise de contratos',
        'Ações de indenização por danos morais e materiais',
        'Questões de responsabilidade civil',
        'Direitos e obrigações entre partes',
        'Resolução de conflitos patrimoniais',
        'Proteção de direitos pessoais e patrimoniais'
      ],
      benefit: 'Proteção completa de seus interesses patrimoniais e pessoais através de uma análise jurídica rigorosa e estratégica.'
    },
    {
      title: 'Direito de Família',
      description: 'Questões familiares envolvem não apenas aspectos jurídicos, mas também emocionais. Atuamos com sensibilidade e estratégia cuidadosa.',
      specialties: [
        'Divórcio consensual e litigioso',
        'Guarda compartilhada e exclusiva',
        'Direito de visita',
        'Pensão alimentícia',
        'Partilha de bens',
        'Reconhecimento de paternidade',
        'Sucessão e herança'
      ],
      benefit: 'Orientação humanizada em momentos delicados, protegendo seus direitos e os de sua família com máxima discrição.'
    },
    {
      title: 'Direito do Consumidor',
      description: 'Como consumidor, você tem direitos que precisam ser protegidos. Atuamos na defesa contra práticas abusivas e produtos defeituosos.',
      specialties: [
        'Reclamações contra fornecedores',
        'Ações por vício de produto ou serviço',
        'Defesa em ações consumeristas',
        'Cobrança de indenizações',
        'Negociação com empresas',
        'Proteção contra práticas abusivas'
      ],
      benefit: 'Defesa robusta de seus direitos como consumidor, buscando indenizações justas e reparação de danos.'
    },
    {
      title: 'Direito de Trânsito',
      description: 'Especializado em questões relacionadas ao trânsito, infrações, multas, cassação de CNH e acidentes.',
      specialties: [
        'Defesa contra infrações de trânsito',
        'Recursos contra multas',
        'Cassação de CNH',
        'Representação em acidentes de trânsito',
        'Indenizações por acidentes',
        'Consultoria preventiva'
      ],
      benefit: 'Proteção contra penalidades injustas e defesa de seus direitos em situações de acidentes e infrações.'
    },
    {
      title: 'Direito Preventivo',
      description: 'A melhor estratégia é antecipar problemas. Oferecemos consultoria estratégica para identificar riscos jurídicos.',
      specialties: [
        'Análise de riscos jurídicos',
        'Elaboração de políticas e procedimentos',
        'Consultoria para empresas',
        'Prevenção de ações trabalhistas',
        'Redução de passivos fiscais',
        'Estratégia de conformidade legal'
      ],
      benefit: 'Redução significativa de riscos, diminuição de custos com litígios, aumento de competitividade e lucratividade.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Nossos Serviços</h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Soluções jurídicas completas para todas as suas necessidades
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section-py bg-white">
        <div className="container">
          {services.map((service, index) => (
            <div key={index} className="mb-16 last:mb-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1a2847] mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mb-6">
                    <h3 className="font-serif text-lg font-bold text-[#1a2847] mb-3">
                      Especialidades:
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {service.specialties.map((specialty, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-600">
                          <span className="text-[#5b9bd5] font-bold mt-1">•</span>
                          <span>{specialty}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="card-depth p-8 h-fit">
                  <h4 className="font-serif text-lg font-bold text-[#1a2847] mb-3">
                    Por que contratar:
                  </h4>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.benefit}
                  </p>
                  <Link href="/contato">
                    <a className="btn-primary inline-flex items-center gap-2 w-full justify-center">
                      Solicitar Informações
                      <ArrowRight size={18} />
                    </a>
                  </Link>
                </div>
              </div>

              {index < services.length - 1 && (
                <div className="divider-line mt-12" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-[#f9fafb]">
        <div className="container text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-[#1a2847]">
            Precisa de Ajuda?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco para discutir seu caso e encontrar a melhor solução
          </p>
          <Link href="/contato">
            <a className="btn-primary inline-flex items-center gap-2">
              Agendar Consulta
              <ArrowRight size={20} />
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
