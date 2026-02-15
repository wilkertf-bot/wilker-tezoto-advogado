import { useEffect } from 'react';
import { MessageCircle, CheckCircle2, Shield, Heart, Users, ArrowRight, AlertCircle } from 'lucide-react';

export default function LandingPageFamilia() {
  useEffect(() => {
    document.title = 'Pensão Alimentícia, Guarda e Convivência | Wilker Tezoto Advogado';
  }, []);

  const whatsappLink = 'https://wa.me/5511978960781?text=Olá%20Wilker!%20Preciso%20de%20ajuda%20com%20Pensão%20Alimentícia,%20Guarda%20ou%20Direito%20de%20Convivência.';

  const problems = [
    {
      icon: AlertCircle,
      title: 'Pensão não é paga?',
      description: 'Cobrança efetiva de pensão alimentícia em atraso'
    },
    {
      icon: Heart,
      title: 'Quer conviver com seus filhos?',
      description: 'Garantia do seu direito de convivência'
    },
    {
      icon: Users,
      title: 'Disputa pela guarda?',
      description: 'Defesa dos melhores interesses das crianças'
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Proteção Legal Completa',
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

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Compelling */}
      <section className="relative bg-gradient-to-br from-[#1a2847] via-[#2d3e5f] to-[#0f1620] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#5b9bd5] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#5b9bd5] rounded-full blur-3xl opacity-20"></div>
        </div>
        
        <div className="container relative z-10 max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              Sua Família Merece Proteção Jurídica
            </h1>
            <p className="text-2xl text-gray-200 mb-8 leading-relaxed font-light">
              Especialista em <span className="font-bold text-[#5b9bd5]">Pensão Alimentícia</span>, <span className="font-bold text-[#5b9bd5]">Guarda de Filhos</span> e <span className="font-bold text-[#5b9bd5]">Direito de Convivência</span>
            </p>
            <p className="text-lg text-gray-300 mb-12 leading-relaxed">
              Questões familiares exigem mais que conhecimento jurídico. Exigem compreensão, estratégia e dedicação. Aqui você encontra tudo isso.
            </p>
            
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-5 px-10 rounded-lg inline-flex items-center justify-center gap-3 transition-all duration-300 shadow-2xl hover:shadow-3xl text-lg md:text-xl"
            >
              <MessageCircle size={28} />
              Conversar Agora pelo WhatsApp
            </a>
            
            <p className="text-sm text-gray-400 mt-6">
              ✓ Resposta em até 1 hora | ✓ Confidencial | ✓ Sem compromisso
            </p>
          </div>

          {/* Lawyer Info */}
          <div className="mt-16 pt-12 border-t border-white border-opacity-20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-left">
                <h2 className="text-3xl font-bold mb-2">Wilker Tezoto Ferreira</h2>
                <p className="text-[#5b9bd5] font-semibold text-lg mb-2">OAB SP 411.063</p>
                <p className="text-gray-300">Especialista em Direito de Família</p>
              </div>
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663241351756/saRzOExSkKERllXB.png"
                alt="Wilker Tezoto Ferreira"
                className="rounded-lg shadow-2xl w-48 h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section - Emotional Connection */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-center text-[#1a2847] mb-4">
            Você Enfrenta Algum Desses Problemas?
          </h2>
          <p className="text-center text-gray-600 text-lg mb-12">
            Você não está sozinho. Milhares de famílias enfrentam situações similares todos os dias.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {problems.map((problem, index) => {
              const Icon = problem.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-[#5b9bd5]"
                >
                  <Icon size={40} className="text-[#5b9bd5] mb-4" />
                  <h3 className="text-xl font-bold text-[#1a2847] mb-3">{problem.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{problem.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-center text-[#1a2847] mb-4">
            Soluções Jurídicas que Funcionam
          </h2>
          <p className="text-center text-gray-600 text-lg mb-12">
            Cada situação é única. Por isso, cada estratégia é personalizada.
          </p>

          <div className="space-y-8">
            {/* Pensão Alimentícia */}
            <div className="bg-gradient-to-r from-blue-50 to-white border-2 border-[#5b9bd5] rounded-xl p-8 md:p-12">
              <h3 className="text-3xl font-bold text-[#1a2847] mb-4">💰 Pensão Alimentícia</h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Você tem direito a receber pensão alimentícia para sustento de seus filhos ou cônjuge. Se a pensão não está sendo paga, existe cobrança. Se o valor é insuficiente, podemos revisar. Nossa atuação garante que você receba o que é seu por direito.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-1" />
                  <span>Cálculo correto da pensão alimentícia</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-1" />
                  <span>Cobrança de valores em atraso</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-1" />
                  <span>Revisão de pensão inadequada</span>
                </li>
              </ul>
            </div>

            {/* Guarda */}
            <div className="bg-gradient-to-r from-purple-50 to-white border-2 border-[#5b9bd5] rounded-xl p-8 md:p-12">
              <h3 className="text-3xl font-bold text-[#1a2847] mb-4">👨‍👩‍👧 Guarda de Filhos</h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                A guarda envolve decisões sobre onde a criança vai morar e quem toma as decisões importantes sobre sua vida. Pode ser compartilhada, unilateral ou alternada. Defendemos sempre os melhores interesses da criança e seus direitos.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-1" />
                  <span>Guarda compartilhada equilibrada</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-1" />
                  <span>Defesa em disputas de guarda</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-1" />
                  <span>Modificação de guarda quando necessário</span>
                </li>
              </ul>
            </div>

            {/* Convivência */}
            <div className="bg-gradient-to-r from-pink-50 to-white border-2 border-[#5b9bd5] rounded-xl p-8 md:p-12">
              <h3 className="text-3xl font-bold text-[#1a2847] mb-4">💕 Direito de Convivência</h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Nenhuma criança deve ser privada do convívio com seus pais. O direito de convivência garante que você possa manter um relacionamento saudável e contínuo com seus filhos, independentemente de separação ou divórcio.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-1" />
                  <span>Estabelecimento de regime de convivência</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-1" />
                  <span>Defesa contra alienação parental</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-1" />
                  <span>Ampliação de direito de convivência</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white">
        <div className="container max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-4">
            Por Que Escolher Wilker Tezoto?
          </h2>
          <p className="text-center text-gray-200 text-lg mb-12">
            Porque sua família merece mais que um advogado. Merece um parceiro estratégico.
          </p>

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

      {/* Testimonial Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 border-l-4 border-[#5b9bd5]">
            <p className="text-xl text-gray-700 italic mb-6 leading-relaxed">
              "Quando perdi o contato com meu filho, pensei que nunca mais veria ele. Wilker não só garantiu meu direito de convivência, como fez isso com humanidade e profissionalismo. Hoje sou pai novamente."
            </p>
            <p className="font-bold text-[#1a2847]">— Cliente satisfeito</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-[#1a2847] via-[#2d3e5f] to-[#0f1620] text-white">
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Não Deixe Sua Família Desprotegida
          </h2>
          <p className="text-xl text-gray-200 mb-12 leading-relaxed">
            Cada dia que passa sem orientação jurídica adequada é um dia de risco. Agende uma consulta confidencial agora mesmo.
          </p>
          
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-6 px-12 rounded-lg inline-flex items-center justify-center gap-3 transition-all duration-300 shadow-2xl hover:shadow-3xl text-xl mb-8"
          >
            <MessageCircle size={32} />
            Falar com Advogado Agora
          </a>

          <p className="text-gray-300 text-lg">
            📱 Responda no WhatsApp | 🔒 Conversas confidenciais | ⚡ Resposta rápida
          </p>

          <div className="mt-12 pt-12 border-t border-white border-opacity-20">
            <img
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663241351756/cbDJbnqRurqcTkSi.jpeg"
              alt="Wilker Tezoto Advogado"
              className="h-16 w-auto mx-auto opacity-80"
            />
            <p className="text-gray-300 mt-6">
              Wilker Tezoto Ferreira | OAB SP 411.063<br />
              Especialista em Direito de Família
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
