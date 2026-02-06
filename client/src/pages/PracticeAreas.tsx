import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

export default function PracticeAreas() {
  const areas = [
    {
      id: 'civil',
      title: 'Direito Civil',
      description: 'O Direito Civil é a base do ordenamento jurídico, regulando as relações entre pessoas, contratos, propriedade e responsabilidade. Oferecemos consultoria e representação em todas as questões civis.\n\nPodemos solucionar questões como direito de família, direito contratual, responsabilidade civil, entre outras.\n\nSomos especializados em elaboração de contratos e na defesa dos direitos dos clientes em processos judiciais.',
      specialties: [
        'Elaboração, revisão e análise de contratos',
        'Ações de indenização por danos morais e materiais',
        'Questões de responsabilidade civil',
        'Direitos e obrigações entre partes',
        'Resolução de conflitos patrimoniais',
        'Proteção de direitos pessoais',
        'Questões de vizinhança',
        'Cobrança de dívidas'
      ],
      benefit: 'Proteger seus interesses patrimoniais e pessoais com uma análise jurídica rigorosa e estratégia adequada.'
    },
    {
      id: 'familia',
      title: 'Direito de Família',
      description: 'Questões familiares envolvem não apenas aspectos jurídicos, mas também emocionais. Atuamos com sensibilidade, conhecimento profundo e estratégia cuidadosa para proteger você e sua família.',
      specialties: [
        'Divórcio consensual e litigioso',
        'Guarda compartilhada e exclusiva',
        'Direito de visita',
        'Pensão alimentícia',
        'Partilha de bens',
        'Reconhecimento de paternidade',
        'Sucessão e herança',
        'Adoção',
        'Questões de casamento e união estável'
      ],
      benefit: 'Orientação humanizada em momentos delicados, protegendo seus direitos e os de sua família com máxima discrição e profissionalismo.'
    },
    {
      id: 'consumidor',
      title: 'Direito do Consumidor',
      description: 'Como consumidor, você tem direitos que precisam ser protegidos. Atuamos na defesa contra práticas abusivas, produtos defeituosos e serviços inadequados, buscando indenizações justas.',
      specialties: [
        'Reclamações contra fornecedores',
        'Ações por vício de produto ou serviço',
        'Defesa em ações consumeristas',
        'Cobrança de indenizações',
        'Negociação com empresas',
        'Proteção contra práticas abusivas',
        'Devolução de valores',
        'Cancelamento de contratos'
      ],
      benefit: 'Defesa robusta de seus direitos como consumidor, buscando indenizações justas e reparação de danos causados por fornecedores irresponsáveis.'
    },
    {
      id: 'transito',
      title: 'Direito de Trânsito',
      description: 'Especializado em questões relacionadas ao trânsito, infrações, multas, cassação de CNH e acidentes. Oferecemos defesa eficaz contra penalidades injustas e representação em situações de acidentes.',
      specialties: [
        'Defesa contra infrações de trânsito',
        'Recursos contra multas',
        'Cassação de CNH',
        'Representação em acidentes de trânsito',
        'Indenizações por acidentes',
        'Consultoria preventiva',
        'Defesa administrativa',
        'Ações contra seguradoras'
      ],
      benefit: 'Proteção contra penalidades injustas e defesa de seus direitos em situações de acidentes e infrações, buscando minimizar impactos em sua vida.'
    },
    {
      id: 'preventivo',
      title: 'Direito Preventivo',
      description: 'A melhor estratégia é antecipar problemas. Oferecemos consultoria estratégica para identificar riscos jurídicos, evitar conflitos e reduzir custos operacionais através de uma atuação proativa.',
      specialties: [
        'Análise de riscos jurídicos',
        'Elaboração de políticas e procedimentos',
        'Consultoria para empresas',
        'Prevenção de ações trabalhistas',
        'Redução de passivos fiscais',
        'Estratégia de conformidade legal',
        'Auditoria jurídica',
        'Treinamento de equipes'
      ],
      benefit: 'Redução significativa de riscos, diminuição de custos com litígios, aumento de competitividade e lucratividade através de uma atuação estratégica e preventiva.',
      focus: [
        'Inibir conflitos antes que se tornem litígios',
        'Reduzir ações trabalhistas através de políticas adequadas',
        'Evitar passivos fiscais e administrativos',
        'Reduzir custos operacionais',
        'Aumentar competitividade e lucratividade'
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Áreas de Atuação</h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Especialização em diversas áreas do direito para atender suas necessidades
          </p>
        </div>
      </section>

      {/* Areas */}
      <section className="section-py bg-white">
        <div className="container">
          {areas.map((area, index) => (
            <div key={area.id} id={area.id} className="mb-20 last:mb-0 scroll-mt-24">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
                <div className="md:col-span-2">
                  <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a2847] mb-4">
                    {area.title}
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    {area.description}
                  </p>

                  {area.focus && (
                    <div className="mb-8 bg-[#f9fafb] p-6 rounded-lg">
                      <h3 className="font-serif text-lg font-bold text-[#1a2847] mb-4">
                        Foco Estratégico:
                      </h3>
                      <ul className="space-y-2">
                        {area.focus.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-600">
                            <span className="text-[#5b9bd5] font-bold mt-1">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#1a2847] mb-4">
                      Especialidades:
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {area.specialties.map((specialty, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-gray-600">
                          <span className="text-[#5b9bd5] font-bold mt-1">✓</span>
                          <span>{specialty}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="card-depth p-8 h-fit sticky top-24">
                  <h4 className="font-serif text-lg font-bold text-[#1a2847] mb-4">
                    Por que contratar:
                  </h4>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {area.benefit}
                  </p>
                  <Link href="/contato">
                    <a className="btn-primary inline-flex items-center gap-2 w-full justify-center">
                      Solicitar Informações
                      <ArrowRight size={18} />
                    </a>
                  </Link>
                </div>
              </div>

              {index < areas.length - 1 && (
                <div className="divider-line mt-16" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white">
        <div className="container text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Qual é Sua Necessidade?
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e descubra como podemos ajudá-lo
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
