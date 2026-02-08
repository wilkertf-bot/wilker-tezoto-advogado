import { Link } from 'wouter';
import { Mail, Instagram, MessageCircle, ArrowRight, AlertCircle, CheckCircle, Shield } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';

export default function DireitosConsumidorArticle() {
  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: 'Direitos do Consumidor: O que você precisa saber' }
      ]} />

      {/* Header */}
      <header className="bg-[#1a2847] text-white py-8">
        <div className="container">
          <Link href="/blog" className="flex items-center gap-2 text-[#5b9bd5] hover:text-white transition-colors mb-6">
            <ArrowRight size={20} className="rotate-180" />
            Voltar ao Blog
          </Link>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Direitos do Consumidor: O que você precisa saber
          </h1>
          <p className="text-gray-300 text-lg">
            Conheça seus direitos fundamentais como consumidor e saiba como se proteger contra práticas abusivas
          </p>
          <p className="text-gray-400 mt-4">15 de Janeiro de 2026</p>
        </div>
      </header>

      {/* Featured Image */}
      <div className="w-full h-96 bg-gray-200 overflow-hidden">
        <img
          src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/NvpQS8bUhHRbflYNQ4bI3D-img-1_1770575910000_na1fn_Y29uc3VtaWRvci1ub3ZvLnBuZw__?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80"
          alt="Direitos do Consumidor"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <article className="container py-12">
        <div className="max-w-3xl mx-auto">
          {/* Introduction */}
          <section className="mb-12">
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              Ser consumidor significa estar protegido por um conjunto robusto de direitos e garantias estabelecidos pela legislação brasileira. O Código de Defesa do Consumidor (CDC), em vigor desde 1990, é um dos marcos legais mais importantes para proteger os direitos de quem compra produtos ou contrata serviços. Porém, muitos consumidores desconhecem seus direitos básicos e acabam sendo prejudicados por práticas comerciais abusivas ou enganosas.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed text-justify">
              Este artigo apresenta um guia completo sobre os direitos fundamentais do consumidor, as práticas proibidas, e os mecanismos legais disponíveis para proteger seus interesses e reclamar quando seus direitos forem violados.
            </p>
          </section>

          {/* Alert Box */}
          <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 mb-12 rounded">
            <div className="flex gap-4">
              <Shield className="text-[#5b9bd5] flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-[#1a2847] mb-2">Seus Direitos são Garantidos por Lei</h3>
                <p className="text-gray-700 text-justify">
                  O Código de Defesa do Consumidor garante direitos inalienáveis que não podem ser renunciados. Mesmo que você assine um contrato abusivo, a lei protege você. Conhecer seus direitos é o primeiro passo para não ser enganado.
                </p>
              </div>
            </div>
          </div>

          {/* Section 1 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">1. Direitos Básicos do Consumidor</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              A legislação brasileira reconhece diversos direitos fundamentais que todo consumidor possui:
            </p>
            
            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-3 flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-600" />
                  Direito à Informação
                </h3>
                <p className="text-gray-700 text-justify">
                  Você tem direito a receber informações claras, precisas e em linguagem acessível sobre produtos e serviços, incluindo preço, características, prazos de entrega, garantia e qualquer restrição de uso.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-3 flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-600" />
                  Direito à Qualidade
                </h3>
                <p className="text-gray-700 text-justify">
                  Produtos e serviços devem ser seguros e adequados ao uso a que se destinam. Se um produto apresentar defeito, você pode exigir conserto, substituição ou devolução do dinheiro.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-3 flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-600" />
                  Direito à Segurança
                </h3>
                <p className="text-gray-700 text-justify">
                  Produtos e serviços não devem oferecer riscos à saúde ou segurança do consumidor. Se um produto causar dano, o fornecedor é responsável por indenizar.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-3 flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-600" />
                  Direito de Arrependimento
                </h3>
                <p className="text-gray-700 text-justify">
                  Em compras realizadas fora do estabelecimento comercial (pela internet, telefone, catálogo), você tem 7 dias para desistir da compra e receber seu dinheiro de volta, sem justificativa.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-3 flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-600" />
                  Direito à Garantia
                </h3>
                <p className="text-gray-700 text-justify">
                  Produtos duráveis têm garantia legal de 30 dias (produtos não duráveis) ou 90 dias (produtos duráveis). Essa garantia é obrigatória e não pode ser eliminada pelo fornecedor.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-3 flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-600" />
                  Direito à Reparação de Danos
                </h3>
                <p className="text-gray-700 text-justify">
                  Se você sofrer danos materiais ou morais por culpa do fornecedor, tem direito a ser indenizado. Isso inclui danos causados por produtos defeituosos ou serviços inadequados.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">2. Práticas Comerciais Proibidas</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              O Código de Defesa do Consumidor proíbe uma série de práticas que prejudicam o consumidor. Conhecê-las ajuda a identificar quando você está sendo enganado:
            </p>
            
            <div className="space-y-4">
              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                <h3 className="font-bold text-[#1a2847] mb-2">Publicidade Enganosa</h3>
                <p className="text-gray-700 text-justify">
                  Quando um anúncio contém informações falsas ou omite informações essenciais sobre o produto. Exemplo: anunciar um produto como "100% natural" quando contém aditivos químicos.
                </p>
              </div>

              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                <h3 className="font-bold text-[#1a2847] mb-2">Publicidade Abusiva</h3>
                <p className="text-gray-700 text-justify">
                  Publicidade que explora o medo, a superstição ou a falta de discernimento. Exemplo: anunciar um remédio milagroso que cura qualquer doença.
                </p>
              </div>

              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                <h3 className="font-bold text-[#1a2847] mb-2">Cobrança de Valores Não Autorizados</h3>
                <p className="text-gray-700 text-justify">
                  Cobrar taxas, juros ou valores não informados previamente. Exemplo: cobrar taxa de "serviço" não mencionada na negociação.
                </p>
              </div>

              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                <h3 className="font-bold text-[#1a2847] mb-2">Cláusulas Abusivas em Contratos</h3>
                <p className="text-gray-700 text-justify">
                  Cláusulas que prejudicam o consumidor de forma excessiva, como isentar o fornecedor de responsabilidade por defeitos ou impedir o direito de arrependimento.
                </p>
              </div>

              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                <h3 className="font-bold text-[#1a2847] mb-2">Recusa de Atender</h3>
                <p className="text-gray-700 text-justify">
                  Recusar venda ou atendimento sem motivo justificado. Exemplo: recusar vender um produto porque o cliente é de determinada cor ou religião.
                </p>
              </div>

              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                <h3 className="font-bold text-[#1a2847] mb-2">Venda Casada</h3>
                <p className="text-gray-700 text-justify">
                  Condicionar a venda de um produto à compra de outro. Exemplo: vender um celular apenas se o cliente comprar também um plano de dados.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">3. Direito de Arrependimento: 7 Dias</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              Um dos direitos mais importantes e menos conhecidos é o direito de arrependimento. Você tem 7 dias para desistir de uma compra realizada fora do estabelecimento comercial:
            </p>
            
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-[#5b9bd5] mb-6">
              <h3 className="font-bold text-[#1a2847] mb-4">Quando se Aplica o Direito de Arrependimento?</h3>
              <ul className="space-y-3 text-gray-700 text-justify">
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">✓</span>
                  <span>Compras pela internet</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">✓</span>
                  <span>Compras por telefone ou catálogo</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">✓</span>
                  <span>Compras em domicílio</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">✓</span>
                  <span>Compras por videoconferência</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="font-bold text-[#1a2847] mb-4">Como Exercer o Direito de Arrependimento?</h3>
              <ol className="space-y-3 text-gray-700 text-justify">
                <li className="flex gap-3">
                  <span className="font-bold text-green-600 flex-shrink-0">1.</span>
                  <span>Notifique o fornecedor por escrito (email, carta, formulário no site) dentro de 7 dias.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-green-600 flex-shrink-0">2.</span>
                  <span>Devolva o produto em perfeito estado, na embalagem original.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-green-600 flex-shrink-0">3.</span>
                  <span>O fornecedor deve devolver seu dinheiro em até 30 dias.</span>
                </li>
              </ol>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed text-justify">
              <strong>Importante:</strong> O fornecedor não pode cobrar nenhuma taxa ou multa pelo arrependimento. Se cobrar, isso é prática abusiva.
            </p>
          </section>

          {/* Section 4 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">4. Garantia Legal vs. Garantia Estendida</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              É importante entender a diferença entre garantia legal e garantia estendida:
            </p>
            
            <div className="overflow-x-auto mb-6">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#1a2847] text-white">
                    <th className="border border-gray-300 p-4 text-left">Aspecto</th>
                    <th className="border border-gray-300 p-4 text-left">Garantia Legal</th>
                    <th className="border border-gray-300 p-4 text-left">Garantia Estendida</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-4 font-bold">Obrigatoriedade</td>
                    <td className="border border-gray-300 p-4">Obrigatória por lei</td>
                    <td className="border border-gray-300 p-4">Opcional, paga à parte</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-4 font-bold">Duração</td>
                    <td className="border border-gray-300 p-4">30 dias (não duráveis) ou 90 dias (duráveis)</td>
                    <td className="border border-gray-300 p-4">Varia conforme contrato (1 a 5 anos)</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-4 font-bold">Custo</td>
                    <td className="border border-gray-300 p-4">Sem custo adicional</td>
                    <td className="border border-gray-300 p-4">Paga pelo consumidor</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-4 font-bold">Defeitos Cobertos</td>
                    <td className="border border-gray-300 p-4">Qualquer defeito de fabricação</td>
                    <td className="border border-gray-300 p-4">Conforme especificado no contrato</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-4 font-bold">Renúncia</td>
                    <td className="border border-gray-300 p-4">Não pode ser renunciada</td>
                    <td className="border border-gray-300 p-4">Pode ser recusada</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed text-justify">
              <strong>Dica importante:</strong> Não confunda garantia legal com garantia estendida. A garantia legal é seu direito inalienável. A garantia estendida é um produto adicional que você pode ou não contratar.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">5. Produtos com Defeito: Seus Direitos</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              Se você comprar um produto que apresente defeito, a lei oferece três opções:
            </p>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#5b9bd5] text-white rounded-full flex items-center justify-center font-bold">1</div>
                <div>
                  <h3 className="font-bold text-[#1a2847] mb-2">Substituição do Produto</h3>
                  <p className="text-gray-700 text-justify">
                    O fornecedor deve trocar o produto por outro idêntico ou equivalente, sem custo para você.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#5b9bd5] text-white rounded-full flex items-center justify-center font-bold">2</div>
                <div>
                  <h3 className="font-bold text-[#1a2847] mb-2">Reparo do Produto</h3>
                  <p className="text-gray-700 text-justify">
                    O fornecedor deve consertar o produto, sem custo para você, dentro de um prazo razoável.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#5b9bd5] text-white rounded-full flex items-center justify-center font-bold">3</div>
                <div>
                  <h3 className="font-bold text-[#1a2847] mb-2">Devolução do Dinheiro</h3>
                  <p className="text-gray-700 text-justify">
                    Se o produto não puder ser consertado ou substituído, você pode exigir a devolução integral do valor pago.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500 mt-6">
              <p className="text-gray-700 text-justify">
                <strong>Prazo importante:</strong> Se o defeito aparecer dentro de 30 dias (produtos não duráveis) ou 90 dias (produtos duráveis), presume-se que o defeito já existia na compra. O fornecedor tem a obrigação de reparar ou substituir.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">6. Reclamações e Denúncias</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              Se seus direitos forem violados, você tem várias opções para reclamar:
            </p>
            
            <div className="space-y-4">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-[#1a2847] mb-2">Reclamação Direta com o Fornecedor</h3>
                <p className="text-gray-700 text-justify">
                  Sempre comece tentando resolver diretamente com a empresa. Faça reclamação por escrito (email ou carta) e guarde comprovante.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-[#1a2847] mb-2">PROCON (Programa de Proteção e Defesa do Consumidor)</h3>
                <p className="text-gray-700 text-justify">
                  Órgão estadual que media conflitos entre consumidor e fornecedor. Oferece atendimento gratuito e pode aplicar multas a empresas que violam direitos.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-[#1a2847] mb-2">Ação Judicial</h3>
                <p className="text-gray-700 text-justify">
                  Se a reclamação não for resolvida, você pode entrar com ação judicial. Em valores pequenos, é possível usar a Justiça Gratuita ou Juizado Especial.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-[#1a2847] mb-2">Denúncia ao Ministério Público</h3>
                <p className="text-gray-700 text-justify">
                  Se a prática é abusiva e afeta muitos consumidores, você pode denunciar ao Ministério Público, que pode investigar e processar criminalmente.
                </p>
              </div>
            </div>
          </section>

          {/* Section 7 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">7. Dicas Práticas para se Proteger</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              Algumas ações simples podem protegê-lo de problemas:
            </p>
            
            <ul className="space-y-4">
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Guarde comprovantes:</strong> Nota fiscal, recibos, emails de confirmação. Eles são essenciais para comprovar a compra.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Leia contratos com atenção:</strong> Não assine nada sem entender. Se houver cláusulas abusivas, recuse.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Desconfie de ofertas muito boas:</strong> Se parece bom demais para ser verdade, provavelmente é.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Pesquise antes de comprar:</strong> Leia avaliações, compare preços e verifique a reputação da empresa.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Não compartilhe dados pessoais:</strong> Nunca forneça dados bancários ou documentos desnecessários.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Use cartão de crédito:</strong> Oferece proteção adicional em caso de fraude ou cobrança indevida.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Denuncie práticas abusivas:</strong> Ajude outros consumidores denunciando empresas que violam direitos.
                </span>
              </li>
            </ul>
          </section>

          {/* CTA Box */}
          <div className="bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white p-8 rounded-lg mb-12">
            <h3 className="font-serif text-2xl font-bold mb-4">Seus Direitos Foram Violados?</h3>
            <p className="mb-6 text-justify">
              Se você foi prejudicado como consumidor e não sabe como proceder, nossa equipe está pronta para ajudá-lo. Oferecemos orientação completa sobre seus direitos e as melhores estratégias para reparação.
            </p>
            <Link href="/contato" className="inline-block bg-[#5b9bd5] hover:bg-[#3d7ab8] text-white font-bold py-3 px-6 rounded transition-colors">
              Agende uma Consulta
            </Link>
          </div>

          {/* Related Articles */}
          <section className="border-t pt-12">
            <h3 className="font-serif text-2xl font-bold text-[#1a2847] mb-8">Artigos Relacionados</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/blog/superendividamento" className="group">
                <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-[#1a2847] mb-2 group-hover:text-[#5b9bd5] transition-colors">
                    Superendividamento: Repactuação de Dívidas e Proteção Judicial
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Entenda seus direitos quando endividado e como o Judiciário protege consumidores em situação de superendividamento.
                  </p>
                </div>
              </Link>
              <Link href="/blog/fraude" className="group">
                <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-[#1a2847] mb-2 group-hover:text-[#5b9bd5] transition-colors">
                    Golpes Digitais e Fraudes Bancárias: Como se Proteger
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Conheça as principais fraudes digitais e aprenda técnicas para proteger seus dados e patrimônio.
                  </p>
                </div>
              </Link>
            </div>
          </section>

          {/* Share Buttons */}
          <section className="border-t mt-12 pt-8">
            <h3 className="font-bold text-[#1a2847] mb-4">Compartilhe este artigo</h3>
            <div className="flex gap-4 flex-wrap">
              <a
                href="https://wa.me/?text=Confira este artigo sobre Direitos do Consumidor: O que você precisa saber - https://wilker-tezoto-advogado.manus.space/blog/direitos-consumidor"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded transition-colors"
              >
                <Instagram size={18} />
                Instagram
              </a>
              <a
                href="mailto:?subject=Direitos do Consumidor: O que você precisa saber&body=Confira este artigo sobre Direitos do Consumidor: O que você precisa saber - https://wilker-tezoto-advogado.manus.space/blog/direitos-consumidor"
                className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded transition-colors"
              >
                <Mail size={18} />
                Email
              </a>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
