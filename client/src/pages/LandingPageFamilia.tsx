import { useEffect } from 'react';
import { MessageCircle, CheckCircle2, Shield, Heart, Users, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

export default function LandingPageFamilia() {
  useEffect(() => {
    document.title = 'Pensão Alimentícia, Guarda e Convivência | Wilker Tezoto Advogado';
  }, []);

  const whatsappLink = 'https://wa.me/5511978960781?text=Olá%20Wilker!%20Gostaria%20de%20conversar%20sobre%20Pensão%20Alimentícia,%20Guarda%20ou%20Direito%20de%20Convivência.';

  const benefits = [
    {
      icon: Shield,
      title: 'Proteção de Direitos',
      description: 'Defesa rigorosa dos seus direitos familiares com estratégia personalizada'
    },
    {
      icon: Heart,
      title: 'Abordagem Humanizada',
      description: 'Compreendemos a sensibilidade das questões familiares e agimos com empatia'
    },
    {
      icon: Users,
      title: 'Experiência Comprovada',
      description: 'Atuação especializada em Direito de Família com resultados efetivos'
    },
    {
      icon: CheckCircle2,
      title: 'Atendimento Direto',
      description: 'Você fala diretamente com o advogado, sem intermediários'
    }
  ];

  const services = [
    {
      title: 'Pensão Alimentícia',
      description: 'Cálculo, revisão e cobrança de pensão alimentícia. Garantimos que você receba o valor justo para sustento de filhos ou cônjuge.'
    },
    {
      title: 'Guarda de Filhos',
      description: 'Guarda compartilhada, unilateral ou alternada. Defendemos os melhores interesses das crianças e seus direitos.'
    },
    {
      title: 'Direito de Convivência',
      description: 'Garantia do direito de convivência com filhos. Atuamos para que você mantenha relacionamento saudável com seus filhos.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#5b9bd5] rounded-full blur-3xl"></div>
        </div>
        
        <div className="container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                Seus Direitos Familiares em Boas Mãos
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Especialista em Pensão Alimentícia, Guarda de Filhos e Direito de Convivência. Proteção jurídica estratégica para sua família.
              </p>
              <div className="flex flex-col gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg inline-flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <MessageCircle size={24} />
                  Falar com Advogado via WhatsApp
                </a>
                <p className="text-sm text-gray-300">
                  ✓ Resposta rápida | ✓ Orientação confidencial | ✓ Sem compromisso
                </p>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663241351756/saRzOExSkKERllXB.png"
                alt="Wilker Tezoto Ferreira - Advogado"
                className="rounded-xl shadow-2xl max-w-md w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Logo Section */}
      <section className="bg-gray-50 py-12 border-b border-gray-200">
        <div className="container">
          <div className="flex flex-col items-center gap-6">
            <img
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663241351756/cbDJbnqRurqcTkSi.jpeg"
              alt="Wilker Tezoto Advogado"
              className="h-20 w-auto"
            />
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[#1a2847] mb-2">Wilker Tezoto Ferreira</h2>
              <p className="text-[#5b9bd5] font-semibold">OAB SP 411.063</p>
              <p className="text-gray-600 mt-2">Especialista em Direito de Família</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#1a2847] mb-4">
              Áreas de Especialização
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Soluções jurídicas completas para questões familiares complexas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:border-[#5b9bd5]"
              >
                <h3 className="text-2xl font-bold text-[#1a2847] mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5b9bd5] font-semibold hover:text-[#1a2847] inline-flex items-center gap-2 transition-colors"
                >
                  Saiba mais <ArrowRight size={18} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Por Que Escolher Wilker Tezoto?
            </h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Experiência, dedicação e resultados comprovados em Direito de Família
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-white bg-opacity-10 backdrop-blur-sm border border-white border-opacity-20 rounded-xl p-8 hover:bg-opacity-20 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <Icon size={32} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                      <p className="text-gray-200 leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white rounded-2xl p-12 md:p-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Pronto para Proteger Seus Direitos?
            </h2>
            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              Agende uma consulta confidencial com Wilker Tezoto. Vamos analisar seu caso e definir a melhor estratégia jurídica para você.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-10 rounded-lg inline-flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
            >
              <MessageCircle size={24} />
              Conversar no WhatsApp Agora
            </a>
            <p className="text-sm text-gray-300 mt-6">
              Resposta em até 1 hora | Segunda a sexta, 9h às 18h
            </p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-12 bg-gray-50 border-t border-gray-200">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold text-[#1a2847] mb-2">
                Dúvidas sobre Pensão, Guarda ou Convivência?
              </h3>
              <p className="text-gray-600">
                Estou aqui para ajudar você a entender seus direitos e proteger sua família.
              </p>
            </div>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg inline-flex items-center justify-center gap-2 transition-all duration-300 whitespace-nowrap"
            >
              <MessageCircle size={20} />
              Falar Agora
            </a>
          </div>
        </div>
      </section>

      {/* Navigation Back */}
      <div className="container py-8">
        <Link href="/">
          <a className="text-[#5b9bd5] hover:text-[#1a2847] font-semibold inline-flex items-center gap-2 transition-colors">
            ← Voltar ao site
          </a>
        </Link>
      </div>
    </div>
  );
}
