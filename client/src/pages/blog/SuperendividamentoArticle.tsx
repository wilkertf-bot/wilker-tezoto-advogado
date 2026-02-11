import { Link } from 'wouter';
import Breadcrumb from '@/components/Breadcrumb';
import { MessageCircle, Mail, TrendingDown, AlertCircle, Instagram } from 'lucide-react';

export default function SuperendividamentoArticle() {
  const shareOnWhatsApp = () => {
    const text = "Confira este artigo sobre Superendividamento: Repactuação de Dívidas";
    const url = window.location.href;
    window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
  };

  const shareByEmail = () => {
    const subject = "Artigo: Superendividamento - Repactuação de Dívidas";
    const body = `Confira este artigo importante sobre soluções para superendividamento:\n\n${window.location.href}`;
    window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  const shareOnInstagram = () => {
    const text = "Confira este artigo sobre Superendividamento: Repactuação de Dívidas";
    const url = "https://wilkertezoto.com/blog/superendividamento";
    window.open(`https://instagram.com/share?url=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: 'Superendividamento: Repaculação de Dívidas' }
      ]} />
      
      {/* Article Header */}
      <section className="section-py bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white">
        <div className="container">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">
            Superendividamento: Repactuação de Dívidas e Soluções Legais
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl">
            Conheça suas opções legais para renegociar dívidas, evitar inscrição no SPC/Serasa e recuperar sua saúde financeira.
          </p>
          <div className="flex flex-wrap gap-4">
            <span className="bg-[#5b9bd5] px-4 py-2 rounded-full text-sm font-medium">Direito do Consumidor</span>
            <span className="text-gray-300 text-sm">8 de Fevereiro de 2026</span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-py">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            {/* Introduction */}
            <div className="mb-12 p-6 bg-orange-50 border-l-4 border-orange-400 rounded">
              <h2 className="text-2xl font-bold text-[#1a2847] mb-4 flex items-center gap-2">
                <TrendingDown size={28} className="text-orange-600" />
                Introdução
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Estar superendividado é uma situação cada vez mais comum no Brasil. Milhões de pessoas enfrentam dificuldades para pagar suas dívidas, seja por desemprego, redução de renda ou gastos inesperados. A boa notícia é que a legislação brasileira oferece mecanismos legais para ajudar consumidores nessa situação. Este artigo apresenta suas opções e direitos.
              </p>
            </div>

            {/* Section 1 */}
            <h2 className="text-3xl font-bold text-[#1a2847] mt-12 mb-6">1. O Que é Superendividamento?</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Superendividamento é a situação em que uma pessoa física não consegue pagar suas dívidas de consumo. De acordo com a Lei nº 14.181/2021, o superendividamento pode ser:
            </p>
            <div className="space-y-4 mb-8">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-2">Superendividamento Passivo</h3>
                <p className="text-gray-700">Quando você não consegue pagar as dívidas apesar de estar cumprindo suas obrigações. Geralmente causado por desemprego, doença ou redução de renda.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-2">Superendividamento Ativo</h3>
                <p className="text-gray-700">Quando você contraiu dívidas de forma irresponsável, sem capacidade de pagamento. Neste caso, você ainda tem direitos, mas com limitações.</p>
              </div>
            </div>

            {/* Section 2 */}
            <h2 className="text-3xl font-bold text-[#1a2847] mt-12 mb-6">2. Seus Direitos como Consumidor Superendividado</h2>
            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 rounded mb-8">
              <h3 className="font-bold text-[#1a2847] mb-4">Direitos Garantidos por Lei</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">✓</span>
                  <span><strong>Direito à repactuação:</strong> Renegociar suas dívidas em condições mais favoráveis</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">✓</span>
                  <span><strong>Direito à informação:</strong> Credores devem informar claramente sobre suas dívidas</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">✓</span>
                  <span><strong>Proteção contra cobrança abusiva:</strong> Proibição de práticas agressivas</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">✓</span>
                  <span><strong>Direito à renegociação judicial:</strong> Se não chegar a acordo com credores</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">✓</span>
                  <span><strong>Proteção do mínimo existencial:</strong> Seus credores não podem bloquear recursos essenciais</span>
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <h2 className="text-3xl font-bold text-[#1a2847] mt-12 mb-6">3. Opções de Repactuação de Dívidas</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Existem várias formas de renegociar suas dívidas:
            </p>
            <div className="space-y-4 mb-8">
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h3 className="font-bold text-[#1a2847] mb-2">1. Negociação Direta com Credores</h3>
                <p className="text-gray-700 mb-3">A forma mais simples e rápida. Entre em contato com seus credores e proponha um novo plano de pagamento.</p>
                <p className="text-gray-700 text-sm"><strong>Vantagens:</strong> Rápido, sem custos, possibilidade de descontos</p>
                <p className="text-gray-700 text-sm"><strong>Desvantagens:</strong> Credores podem recusar, sem proteção legal</p>
              </div>

              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h3 className="font-bold text-[#1a2847] mb-2">2. Mediação Extrajudicial</h3>
                <p className="text-gray-700 mb-3">Um mediador neutro ajuda você e seus credores a chegar a um acordo.</p>
                <p className="text-gray-700 text-sm"><strong>Vantagens:</strong> Imparcial, mais estruturado, acordo vinculativo</p>
                <p className="text-gray-700 text-sm"><strong>Desvantagens:</strong> Pode ter custos, leva mais tempo</p>
              </div>

              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h3 className="font-bold text-[#1a2847] mb-2">3. Plano de Repactuação Judicial</h3>
                <p className="text-gray-700 mb-3">Você solicita ao juiz um plano de pagamento que considere sua situação financeira.</p>
                <p className="text-gray-700 text-sm"><strong>Vantagens:</strong> Proteção legal, credores obrigados a aceitar, redução de juros</p>
                <p className="text-gray-700 text-sm"><strong>Desvantagens:</strong> Requer advogado, leva tempo, custas processuais</p>
              </div>

              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h3 className="font-bold text-[#1a2847] mb-2">4. Programa de Proteção ao Consumidor Superendividado</h3>
                <p className="text-gray-700 mb-3">Alguns estados e municípios oferecem programas específicos para ajudar consumidores superendividados.</p>
                <p className="text-gray-700 text-sm"><strong>Vantagens:</strong> Gratuito, orientação profissional, negociação coletiva</p>
                <p className="text-gray-700 text-sm"><strong>Desvantagens:</strong> Disponibilidade limitada, pode ter fila de espera</p>
              </div>
            </div>

            {/* Section 4 */}
            <h2 className="text-3xl font-bold text-[#1a2847] mt-12 mb-6">4. Passo a Passo para Renegociar Suas Dívidas</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Siga este procedimento para renegociar com sucesso:
            </p>
            <div className="space-y-4 mb-8">
              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">1</span>
                  Faça um Diagnóstico Financeiro
                </h3>
                <p className="text-gray-700">Liste todas as suas dívidas, credores, valores, taxas de juros e prazos. Calcule sua renda mensal e despesas essenciais.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">2</span>
                  Priorize as Dívidas
                </h3>
                <p className="text-gray-700">Comece pelas dívidas com maiores juros ou que oferecem maior risco (como hipoteca ou aluguel).</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">3</span>
                  Prepare uma Proposta Realista
                </h3>
                <p className="text-gray-700">Calcule quanto você pode pagar mensalmente. Seja realista - uma proposta impossível será rejeitada.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">4</span>
                  Entre em Contato com Credores
                </h3>
                <p className="text-gray-700">Ligue ou envie carta registrada explicando sua situação e apresentando sua proposta de pagamento.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">5</span>
                  Negocie os Termos
                </h3>
                <p className="text-gray-700">Esteja aberto a negociação. Credores podem aceitar redução de juros, parcelamento ou até abatimento do principal.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">6</span>
                  Obtenha Acordo por Escrito
                </h3>
                <p className="text-gray-700">Sempre exija um documento escrito com os novos termos. Isso protege ambas as partes.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">7</span>
                  Cumpra o Acordo
                </h3>
                <p className="text-gray-700">Pague as parcelas conforme acordado. Isso reconstrói sua reputação creditícia.</p>
              </div>
            </div>

            {/* Section 5 */}
            <h2 className="text-3xl font-bold text-[#1a2847] mt-12 mb-6">5. Proteção Contra Cobrança Abusiva</h2>
            <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded mb-8">
              <h3 className="font-bold text-[#1a2847] mb-4 flex items-center gap-2">
                <AlertCircle size={24} className="text-red-600" />
                Práticas Proibidas
              </h3>
              <p className="text-gray-700 mb-4">Credores não podem:</p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span className="font-bold text-red-600 flex-shrink-0">✗</span>
                  <span>Fazer ligações antes de 8h ou depois de 20h</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-red-600 flex-shrink-0">✗</span>
                  <span>Fazer ligações repetidas e constrangedoras</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-red-600 flex-shrink-0">✗</span>
                  <span>Ameaçar, intimidar ou usar linguagem ofensiva</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-red-600 flex-shrink-0">✗</span>
                  <span>Divulgar sua situação de inadimplência para terceiros</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-red-600 flex-shrink-0">✗</span>
                  <span>Cobrar juros e multas abusivos</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-red-600 flex-shrink-0">✗</span>
                  <span>Bloquear recursos essenciais (água, luz, alimentos)</span>
                </li>
              </ul>
            </div>

            {/* Section 6 */}
            <h2 className="text-3xl font-bold text-[#1a2847] mt-12 mb-6">6. Recuperando Seu Crédito</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Após renegociar suas dívidas, você pode recuperar seu crédito:
            </p>
            <div className="space-y-4 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg border border-[#5b9bd5]">
                <p className="text-gray-700"><strong>Pague em dia:</strong> Cumprir o acordo é essencial para recuperar sua reputação.</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-[#5b9bd5]">
                <p className="text-gray-700"><strong>Solicite exclusão do SPC/Serasa:</strong> Após pagar, você pode solicitar a exclusão do seu nome dos órgãos de proteção ao crédito.</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-[#5b9bd5]">
                <p className="text-gray-700"><strong>Comece pequeno:</strong> Solicite um cartão de crédito com limite baixo e use responsavelmente.</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-[#5b9bd5]">
                <p className="text-gray-700"><strong>Crie um fundo de emergência:</strong> Economize para evitar futuro endividamento.</p>
              </div>
            </div>

            {/* Conclusion */}
            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 rounded mt-12">
              <h2 className="text-2xl font-bold text-[#1a2847] mb-4">Conclusão</h2>
              <p className="text-gray-700 leading-relaxed">
                Estar superendividado não é o fim do mundo. A legislação brasileira oferece mecanismos para ajudá-lo a sair dessa situação. O importante é agir rápido, ser honesto com seus credores e buscar ajuda profissional quando necessário. Com planejamento e disciplina, você pode recuperar sua saúde financeira e reconstruir seu crédito.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-12 p-8 bg-gradient-to-r from-[#1a2847] to-[#0f1620] text-white rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4">Superendividado? Precisamos Ajudar!</h3>
              <p className="mb-6 text-gray-200">
                Nossa equipe pode orientá-lo sobre as melhores estratégias para renegociar suas dívidas.
              </p>
              <Link href="/contato">
                <span className="btn-primary inline-block">Agendar Consulta</span>
              </Link>
            </div>
          </div>

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-bold text-[#1a2847] mb-6">Compartilhe este artigo:</h3>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={shareOnWhatsApp}
                className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                <MessageCircle size={20} />
                WhatsApp
              </button>
              <button
                onClick={shareByEmail}
                className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                <Mail size={20} />
                Email
              </button>
              <button
                onClick={shareOnInstagram}
                className="flex items-center gap-2 px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors font-medium"
              >
                <Instagram size={20} />
                Instagram
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
