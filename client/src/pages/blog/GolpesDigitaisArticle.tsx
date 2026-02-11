import { Link } from 'wouter';
import Breadcrumb from '@/components/Breadcrumb';
import { MessageCircle, Mail, Shield, AlertCircle, Instagram } from 'lucide-react';

export default function GolpesDigitaisArticle() {
  const shareOnWhatsApp = () => {
    const text = "Confira este artigo sobre Golpes Digitais e Fraudes Bancárias";
    const url = window.location.href;
    window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
  };

  const shareByEmail = () => {
    const subject = "Artigo: Golpes Digitais e Fraudes Bancárias";
    const body = `Confira este artigo importante sobre proteção contra fraudes:\n\n${window.location.href}`;
    window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  const shareOnInstagram = () => {
    const text = "Confira este artigo sobre Golpes Digitais e Fraudes Bancárias";
    const url = "https://wilkertezoto.com/blog/golpes-digitais";
    window.open(`https://instagram.com/share?url=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: 'Golpes Digitais e Fraudes Bancárias' }
      ]} />
      
      {/* Article Header */}
      <section className="section-py bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white">
        <div className="container">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">
            Golpes Digitais e Fraudes Bancárias: Seus Direitos e Proteção
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl">
            Entenda a responsabilidade dos bancos, seus direitos como consumidor e como se proteger de fraudes online e golpes digitais.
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
            <div className="mb-12 p-6 bg-red-50 border-l-4 border-red-400 rounded">
              <h2 className="text-2xl font-bold text-[#1a2847] mb-4 flex items-center gap-2">
                <AlertCircle size={28} className="text-red-600" />
                Introdução
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Os golpes digitais e fraudes bancárias aumentam exponencialmente a cada ano. Criminosos utilizam técnicas sofisticadas para roubar dados pessoais, acessar contas bancárias e realizar transações fraudulentas. Se você foi vítima de fraude bancária, saiba que a lei o protege e você tem direitos garantidos. Este artigo explora seus direitos, a responsabilidade dos bancos e estratégias de proteção.
              </p>
            </div>

            {/* Section 1 */}
            <h2 className="text-3xl font-bold text-[#1a2847] mt-12 mb-6">1. Tipos Comuns de Golpes Digitais</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Conhecer os tipos de golpes é o primeiro passo para se proteger:
            </p>
            <div className="space-y-4 mb-8">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-2">Phishing</h3>
                <p className="text-gray-700">Criminosos enviam emails ou mensagens falsas fingindo ser seu banco, pedindo para confirmar dados pessoais ou clicar em links maliciosos.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-2">Malware e Spyware</h3>
                <p className="text-gray-700">Programas maliciosos instalados no seu computador ou celular que rastreiam suas atividades e roubam informações bancárias.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-2">Clonagem de Cartão</h3>
                <p className="text-gray-700">Criminosos copiam os dados do seu cartão de crédito ou débito para fazer compras fraudulentas.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-2">Roubo de Identidade</h3>
                <p className="text-gray-700">Criminosos usam seus dados pessoais para abrir contas, solicitar empréstimos ou realizar transações em seu nome.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-2">Golpe do Falso Suporte Técnico</h3>
                <p className="text-gray-700">Criminosos fingem ser suporte técnico e convencem você a dar acesso remoto ao seu computador ou revelar informações sensíveis.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-2">Transações Não Autorizadas</h3>
                <p className="text-gray-700">Saques, transferências ou compras realizadas sem sua autorização em sua conta bancária.</p>
              </div>
            </div>

            {/* Section 2 */}
            <h2 className="text-3xl font-bold text-[#1a2847] mt-12 mb-6">2. Responsabilidade do Banco em Fraudes</h2>
            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 rounded mb-8">
              <h3 className="font-bold text-[#1a2847] mb-4">O Banco é Responsável?</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Sim! De acordo com a legislação brasileira, o banco é responsável por fraudes em sua plataforma, especialmente quando:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">•</span>
                  <span>Há falha na segurança do sistema bancário</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">•</span>
                  <span>O banco não implementa mecanismos de segurança adequados</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">•</span>
                  <span>Não há comprovação de que você autorizou a transação</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">•</span>
                  <span>O banco falha em notificá-lo sobre transações suspeitas</span>
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <h2 className="text-3xl font-bold text-[#1a2847] mt-12 mb-6">3. Seus Direitos como Consumidor</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Se você foi vítima de fraude bancária, você tem direitos garantidos por lei:
            </p>
            <div className="space-y-4 mb-8">
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h3 className="font-bold text-[#1a2847] mb-2">Direito à Restituição</h3>
                <p className="text-gray-700">Você tem direito a receber de volta o valor fraudulentamente debitado de sua conta, sem descontos ou multas.</p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h3 className="font-bold text-[#1a2847] mb-2">Direito à Indenização</h3>
                <p className="text-gray-700">Além da restituição, você pode exigir indenização por danos morais e materiais causados pela fraude.</p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h3 className="font-bold text-[#1a2847] mb-2">Direito a Informação</h3>
                <p className="text-gray-700">O banco deve informar imediatamente sobre transações suspeitas e fornecer detalhes sobre a fraude.</p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h3 className="font-bold text-[#1a2847] mb-2">Direito ao Bloqueio de Conta</h3>
                <p className="text-gray-700">Você pode exigir o bloqueio imediato de sua conta para evitar fraudes adicionais.</p>
              </div>
            </div>

            {/* Section 4 */}
            <h2 className="text-3xl font-bold text-[#1a2847] mt-12 mb-6">4. O Que Fazer se Você Foi Vítima de Fraude</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Siga este procedimento imediatamente:
            </p>
            <div className="space-y-4 mb-8">
              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">1</span>
                  Contate o Banco Imediatamente
                </h3>
                <p className="text-gray-700">Ligue para o banco assim que notar a fraude. Solicite bloqueio de cartão e congelamento de conta.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">2</span>
                  Registre Boletim de Ocorrência
                </h3>
                <p className="text-gray-700">Dirija-se à delegacia de polícia e registre boletim de ocorrência sobre a fraude. Isso é importante para comprovação.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">3</span>
                  Documente Tudo
                </h3>
                <p className="text-gray-700">Guarde extratos bancários, comprovantes de transações, emails do banco e qualquer comunicação relacionada.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">4</span>
                  Envie Reclamação Formal
                </h3>
                <p className="text-gray-700">Envie carta ao banco solicitando restituição e explicando os detalhes da fraude. Use carta registrada.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">5</span>
                  Recorra ao PROCON
                </h3>
                <p className="text-gray-700">Se o banco não resolver, registre reclamação no PROCON (Programa de Proteção ao Consumidor).</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-transparent p-6 rounded-lg border-l-4 border-[#5b9bd5]">
                <h3 className="font-bold text-[#1a2847] mb-2 flex items-center gap-2">
                  <span className="bg-[#5b9bd5] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">6</span>
                  Busque Ajuda Jurídica
                </h3>
                <p className="text-gray-700">Se necessário, procure um advogado para ação judicial contra o banco.</p>
              </div>
            </div>

            {/* Section 5 */}
            <h2 className="text-3xl font-bold text-[#1a2847] mt-12 mb-6">5. Dicas de Proteção Contra Fraudes</h2>
            <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded mb-8">
              <h3 className="font-bold text-[#1a2847] mb-4 flex items-center gap-2">
                <Shield size={24} className="text-green-600" />
                Proteja-se Agora
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span className="font-bold text-green-600 flex-shrink-0">✓</span>
                  <span><strong>Use senhas fortes:</strong> Combine letras, números e símbolos. Nunca compartilhe sua senha.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-green-600 flex-shrink-0">✓</span>
                  <span><strong>Ative autenticação em dois fatores:</strong> Adiciona camada extra de segurança à sua conta.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-green-600 flex-shrink-0">✓</span>
                  <span><strong>Não clique em links suspeitos:</strong> Verifique o remetente antes de clicar em links de emails.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-green-600 flex-shrink-0">✓</span>
                  <span><strong>Mantenha software atualizado:</strong> Atualizações incluem correções de segurança.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-green-600 flex-shrink-0">✓</span>
                  <span><strong>Use antivírus:</strong> Proteja seu computador contra malware e spyware.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-green-600 flex-shrink-0">✓</span>
                  <span><strong>Monitore sua conta:</strong> Verifique regularmente extratos e transações.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-green-600 flex-shrink-0">✓</span>
                  <span><strong>Desconfie de ofertas muito boas:</strong> Se parece bom demais para ser verdade, provavelmente é um golpe.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-green-600 flex-shrink-0">✓</span>
                  <span><strong>Não compartilhe dados pessoais:</strong> Bancos nunca pedem dados sensíveis por email ou telefone.</span>
                </li>
              </ul>
            </div>

            {/* Conclusion */}
            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 rounded mt-12">
              <h2 className="text-2xl font-bold text-[#1a2847] mb-4">Conclusão</h2>
              <p className="text-gray-700 leading-relaxed">
                Golpes digitais e fraudes bancárias são crimes sérios, e você tem direitos garantidos por lei. Se foi vítima, não desista. Muitos casos resultam em restituição e indenização quando bem documentados e apresentados adequadamente. Combine vigilância com conhecimento de seus direitos para se proteger e, se necessário, busque ajuda legal para garantir justiça.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-12 p-8 bg-gradient-to-r from-[#1a2847] to-[#0f1620] text-white rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4">Vítima de Fraude Bancária?</h3>
              <p className="mb-6 text-gray-200">
                Nossa equipe especializada pode ajudá-lo a recuperar seu dinheiro e garantir seus direitos.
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
