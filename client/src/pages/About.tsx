import { MapPin, Phone, Instagram, Handshake, Search, Scale } from 'lucide-react';
import { Link } from 'wouter';

export default function About() {
  const differentials = [
    {
      title: 'Atendimento Direto com o Advogado',
      description: 'Você não fala com secretárias ou assistentes. Seu caso é atendido pessoalmente pelo advogado.'
    },
    {
      title: 'Análise Individualizada de Cada Caso',
      description: 'Não existem soluções genéricas. Cada situação é analisada em profundidade para encontrar a melhor estratégia.'
    },
    {
      title: 'Atuação Estratégica',
      description: 'Não apenas reativa, mas proativa. Antecipamos problemas e buscamos as melhores soluções.'
    },
    {
      title: 'Comunicação Clara e Transparência',
      description: 'Você sempre saberá o que está acontecendo com seu caso. Explicamos em linguagem clara.'
    },
    {
      title: 'Compromisso com o Cliente',
      description: 'Seu sucesso é nosso sucesso. Trabalhamos com dedicação total para proteger seus direitos.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">O Escritório</h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Conheça nosso profissional e nossa filosofia de trabalho
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-py bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663241351756/saRzOExSkKERllXB.png"
                alt="Wilker Tezoto Ferreira"
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>

            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a2847] mb-2">
                Wilker Tezoto Ferreira
              </h2>
              <p className="text-[#5b9bd5] font-semibold text-lg mb-6">
                OAB SP 411.063
              </p>

              <p className="text-gray-600 text-lg leading-relaxed mb-6 text-justify">
                Wilker Tezoto Ferreira combina rigor técnico e visão estratégica para oferecer uma advocacia de excelência. Com foco na defesa intransigente dos interesses de seus clientes, cada caso é tratado como uma unidade estratégica, onde a profundidade jurídica se une a um planejamento preciso para alcançar resultados sólidos e seguros.
              </p>

              <p className="text-gray-600 text-lg leading-relaxed mb-6 text-justify">
                Sua atuação é alicerçada em três pilares fundamentais: ética, transparência e resolutividade. Mais do que o patrocínio de causas, Wilker entrega consultoria consultiva e contenciosa que antecipa riscos e protege o patrimônio e os direitos de quem confia em seu trabalho.
              </p>

              <p className="text-gray-600 text-lg leading-relaxed text-justify">
                O diferencial reside no atendimento personalizado: um acompanhamento próximo e humano, que traduz a complexidade jurídica em clareza e previsibilidade. É a advocacia exercida com o máximo de responsabilidade técnica e o compromisso absoluto com a melhor decisão jurídica.
              </p>
            </div>
          </div>

          {/* Diferenciais */}
          <div className="mb-16">
            <h3 className="font-serif text-4xl md:text-5xl font-bold text-[#1a2847] mb-12 text-center">
              Por Que Nos Escolher?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {differentials.map((item, index) => (
                <div key={index} className="card-depth p-8">
                  <h4 className="font-serif text-lg font-bold text-[#1a2847] mb-3">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed text-justify">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mission, Vision, Values */}
          <div className="mb-16">
            <div className="text-center mb-16">
              <h3 className="font-serif text-4xl md:text-5xl font-bold text-[#1a2847] mb-4">
                Nossa Filosofia
              </h3>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Os pilares que guiam nossa atuação profissional
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Mission */}
              <div className="card-depth p-8 text-center">
                <div className="flex justify-center mb-6">
                  <Handshake size={64} className="text-[#5b9bd5]" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#1a2847] mb-4">
                  Missão
                </h4>
                <p className="text-gray-600 leading-relaxed text-justify">
                  Total satisfação de nossos clientes, dentro dos mais estreitos valores éticos, eficazes e qualitativos.
                </p>
              </div>

              {/* Vision */}
              <div className="card-depth p-8 text-center">
                <div className="flex justify-center mb-6">
                  <Search size={64} className="text-[#5b9bd5]" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#1a2847] mb-4">
                  Visão
                </h4>
                <p className="text-gray-600 leading-relaxed text-justify">
                  Ser referência na excelência e efetividade na solução de problemas jurídicos dos nossos clientes.
                </p>
              </div>

              {/* Values */}
              <div className="card-depth p-8 text-center">
                <div className="flex justify-center mb-6">
                  <Scale size={64} className="text-[#5b9bd5]" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#1a2847] mb-4">
                  Valores
                </h4>
                <p className="text-gray-600 leading-relaxed text-justify">
                  Honestidade, comprometimento, profissionalismo qualidade e dedicação SEMPRE!
                </p>
              </div>
            </div>
          </div>

          {/* Localização */}
          <div className="bg-[#f9fafb] rounded-lg p-8 md:p-12">
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-[#1a2847] mb-8">
              Localização
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-start gap-4 mb-6">
                  <MapPin size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif font-bold text-[#1a2847] mb-2">Endereço</h4>
                    <p className="text-gray-600 leading-relaxed">
                      Praça Vieira do Couto, 90, Conj. 01<br />
                      Jardim Vila Formosa<br />
                      São Paulo, SP<br />
                      CEP 03470-010
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <Phone size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif font-bold text-[#1a2847] mb-2">Contato</h4>
                    <a href="tel:+5511978960781" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium">
                      (11) 97896-0781
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Instagram size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif font-bold text-[#1a2847] mb-2">Instagram</h4>
                    <a
                      href="https://www.instagram.com/wilker_tezoto_adv"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium"
                    >
                      @wilker_tezoto_adv
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6">
                <p className="text-gray-600 mb-4">
                  Horário de Funcionamento:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>
                    <strong>Segunda a Sexta:</strong> 09:00 - 18:00
                  </li>
                  <li>
                    <strong>Sábado e Domingo:</strong> Fechado
                  </li>
                </ul>
                <p className="text-gray-600 mt-6 text-sm">
                  Agende sua consulta através do WhatsApp ou formulário de contato
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white">
        <div className="container text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Pronto para Começar?
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e agende sua consulta
          </p>
          <Link href="/contato" className="btn-secondary inline-flex items-center gap-2">
            Agendar Consulta
          </Link>
        </div>
      </section>
    </div>
  );
}
