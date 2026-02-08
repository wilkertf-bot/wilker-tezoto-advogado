import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function BlogPostPensao() {
  return (
    <div className="min-h-screen">
      {/* Back Button */}
      <section className="bg-white border-b border-gray-200">
        <div className="container py-4">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[#5b9bd5] hover:text-[#3d7ab8] font-medium">
            <ArrowLeft size={20} />
            Voltar ao Blog
          </Link>
        </div>
      </section>

      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-16 md:py-24">
        <div className="container">
          <span className="inline-block text-sm font-semibold text-[#5b9bd5] bg-blue-900 bg-opacity-50 px-3 py-1 rounded-full mb-4">
            Direito de Família
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Pensão Alimentícia: Direitos e Deveres
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Entenda como funciona a pensão alimentícia, quem tem direito, como calcular o valor justo e quais são as obrigações legais
          </p>
          <p className="text-gray-400 mt-6">
            Publicado em 12 de Janeiro de 2026
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-white">
        <div className="container py-12">
          <div className="h-96 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/MhIUQNieXLZY0lFTeF48Jr-img-1_1770574698000_na1fn_Y29uc3VtaWRvci1kaXJlaXRvcy1hcnRpY2xl.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L01oSVVRTmllWExaWTBsRlRlRjQ4SnItaW1nLTFfMTc3MDU3NDY5ODAwMF9uYTFmbl9ZMjl1YzNWdGFXUnZjaTFrYVhKbGFYUnZjeTFoY25ScFkyeGwucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=VKkMJ4ZzSn-hWE-CfmBVcv1K1Bm1pm9~bJ9regZG5nK4~d8qGDgQU1igQOuL~G7AWTf0H-nrhduSsY-YGDQz3v7LWonK6nJgiMIEbVhGAk9tO9Eg3JkNdpnY83q~q~igizZfhATU~qFXOAzfLHTUkdPux5fWgkSNt9-0GnTfjQr7gcJCnDO1TCryWmlRrRRxFMx6cWh4GUMX17m60BM4Ubm5QwLcCAIe2zdtHNsEzVm0pkGqLPN4u9VNG7u1u3~l3SvB5oB4dYC7VOB61nCwgzEkQKnF46oeiowPGpfI0JStnDiUdGyuE3b~HcmG8TRyKMQ~3hdqc1GO-ZSPkwHczg__"
              alt="Pensão Alimentícia"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="bg-white py-16">
        <div className="container max-w-3xl">
          <article className="prose prose-lg max-w-none">
            {/* Introduction */}
            <p className="text-lg text-gray-700 leading-relaxed mb-8 italic border-l-4 border-[#5b9bd5] pl-6 py-4 bg-blue-50">
              A pensão alimentícia é uma obrigação legal que visa garantir o sustento de pessoas que não possuem condições financeiras suficientes para se manter. Trata-se de um direito fundamental, especialmente quando envolve crianças e adolescentes, e sua regulamentação busca assegurar dignidade e bem-estar. Compreender os direitos e deveres relacionados à pensão alimentícia é essencial para evitar conflitos e garantir o cumprimento adequado da lei.
            </p>

            {/* Section 1 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              O que é pensão alimentícia e sua importância legal
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A pensão alimentícia é uma prestação pecuniária (pagamento em dinheiro) que uma pessoa é obrigada a fornecer a outra para garantir seu sustento. Ela abrange não apenas alimentação, mas também despesas com moradia, educação, saúde, vestuário e lazer. A pensão alimentícia é regulada pelo Código Civil Brasileiro e pela Constituição Federal, que reconhecem o direito de toda pessoa a ter suas necessidades básicas atendidas.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              A importância legal da pensão alimentícia reside no princípio da solidariedade familiar. Pais têm o dever legal de sustentar seus filhos, assim como filhos maiores podem ser obrigados a sustentar pais idosos ou incapazes. Essa obrigação não cessa automaticamente com o divórcio ou separação, mas continua enquanto existirem as condições que a geraram.
            </p>

            {/* Section 2 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Quem tem direito à pensão alimentícia
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Têm direito à pensão alimentícia os filhos menores de idade ou maiores de idade que se encontrem em situação de necessidade. Também podem ser beneficiários cônjuges ou ex-cônjuges que não possuem meios para se sustentar, bem como pais idosos ou incapazes que necessitam de suporte financeiro. A lei também prevê pensão alimentícia entre avós e netos, irmãos e outras relações familiares, desde que comprovada a necessidade e a possibilidade do alimentante (quem paga).
            </p>

            {/* Section 3 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Como é calculada a pensão alimentícia
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O cálculo da pensão alimentícia segue o princípio do binômio necessidade e possibilidade. Isso significa que se analisa, de um lado, as necessidades concretas de quem receberá a pensão (alimentação, educação, saúde, lazer) e, de outro, a capacidade financeira de quem pagará. Não existe um percentual fixo estabelecido em lei; cada caso é analisado individualmente.
            </p>

            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Fatores Considerados no Cálculo</h3>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• Renda do alimentante (salários, aluguéis, investimentos)</li>
                <li>• Despesas do alimentante (moradia, saúde, outras obrigações)</li>
                <li>• Necessidades específicas do alimentado (idade, saúde, educação)</li>
                <li>• Padrão de vida mantido durante o casamento</li>
                <li>• Número de filhos e outras obrigações alimentares</li>
                <li>• Contribuição da mãe ou outro responsável</li>
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Em casos de divórcio ou separação, é comum que a pensão alimentícia seja fixada em percentual da renda do alimentante, variando geralmente entre 15% e 30%, dependendo das circunstâncias específicas. Quando há consenso entre as partes, elas podem acordar um valor que seja justo para ambas.
            </p>

            {/* Section 4 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Deveres do alimentante (quem paga)
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O alimentante tem o dever legal de pagar a pensão alimentícia no valor fixado, dentro do prazo estabelecido. Esse pagamento deve ser regular e pontual, geralmente realizado mensalmente. O não pagamento da pensão alimentícia é considerado crime de abandono material, podendo resultar em consequências legais graves.
            </p>

            <div className="bg-red-50 border-l-4 border-red-400 p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Consequências do Não Pagamento</h3>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• Ação de cobrança judicial com penhora de bens</li>
                <li>• Bloqueio de contas bancárias</li>
                <li>• Inscrição em órgãos de proteção ao crédito</li>
                <li>• Processo criminal por abandono material</li>
                <li>• Possibilidade de prisão (em casos de inadimplência grave)</li>
                <li>• Acúmulo de juros e multas sobre o débito</li>
              </ul>
            </div>

            {/* Section 5 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Direitos do alimentado (quem recebe)
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O alimentado tem o direito de receber a pensão alimentícia de forma regular e em valor suficiente para cobrir suas necessidades. Também tem direito de buscar a revisão do valor da pensão caso haja mudanças significativas nas circunstâncias financeiras de ambas as partes. Se o alimentante deixar de pagar, o alimentado pode recorrer ao Judiciário para cobrar o débito e garantir o cumprimento da obrigação.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Além disso, o alimentado tem direito de receber pensão alimentícia mesmo que o alimentante esteja desempregado, desde que comprovado que ele tem capacidade de trabalho. O desemprego não é justificativa válida para deixar de pagar a pensão alimentícia, especialmente quando envolve filhos menores.
            </p>

            {/* Section 6 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Revisão e modificação da pensão alimentícia
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A pensão alimentícia não é imutável. Ela pode ser revisada ou modificada quando há mudanças significativas nas circunstâncias que a determinaram. Se o alimentante sofrer redução de renda, pode requerer a diminuição do valor. Inversamente, se o alimentado tiver necessidades aumentadas ou o alimentante tiver aumento de renda, pode-se requerer o aumento da pensão.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              A revisão deve ser solicitada judicialmente, apresentando provas das mudanças nas circunstâncias. É importante manter documentação atualizada de renda e despesas para fundamentar adequadamente qualquer pedido de modificação.
            </p>

            {/* Section 7 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Quando cessa a obrigação de pagar pensão alimentícia
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A pensão alimentícia de filhos geralmente cessa quando eles atingem a maioridade (18 anos), a menos que estejam estudando ou em situação de necessidade comprovada. Para filhos maiores que estudam, a pensão pode continuar até a conclusão do curso, desde que o alimentado não tenha renda suficiente.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              A pensão alimentícia também cessa quando o alimentado passa a ter condições financeiras próprias para se manter, quando ocorre morte do alimentante ou alimentado, ou quando há reconciliação do casal (no caso de ex-cônjuges). Em qualquer situação, a cessação deve ser formalizada judicialmente.
            </p>

            {/* Section 8 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              A importância de orientação jurídica especializada
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Questões envolvendo pensão alimentícia são delicadas e requerem análise cuidadosa das circunstâncias específicas de cada caso. Uma orientação jurídica especializada garante que seus direitos sejam protegidos, que o valor fixado seja justo e que todos os procedimentos legais sejam seguidos corretamente. Um advogado experiente pode ajudar tanto na fixação inicial da pensão quanto em revisões futuras ou em ações de cobrança.
            </p>

            {/* Conclusion */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Considerações finais
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              A pensão alimentícia é um direito fundamental que garante dignidade e bem-estar, especialmente de crianças e adolescentes. Compreender os direitos e deveres envolvidos é essencial para garantir o cumprimento adequado da lei e evitar conflitos. Seja você um alimentante buscando entender suas obrigações ou um alimentado lutando por seus direitos, contar com orientação jurídica especializada faz toda a diferença na resolução adequada da questão.
            </p>
          </article>

          {/* CTA */}
          <div className="mt-16 p-8 bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white rounded-lg">
            <h3 className="font-serif text-2xl font-bold mb-3">
              Dúvidas sobre pensão alimentícia?
            </h3>
            <p className="text-gray-200 mb-6">
              Agende uma consulta com nosso especialista em Direito de Família e receba orientação personalizada sobre seu caso.
            </p>
            <Link href="/contato" className="inline-block bg-white text-[#1a2847] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Agendar Consulta
            </Link>
          </div>
        </div>
      </section>

      {/* Share Section */}
      <section className="bg-white border-t border-b border-gray-200 py-12">
        <div className="container max-w-3xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-2">
                Compartilhe este Artigo
              </h3>
              <p className="text-gray-600 text-sm">
                Ajude outros a conhecer seus direitos jurídicos
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href={`https://wa.me/?text=Confira este artigo: Pensão Alimenticia: Direitos e Deveres - ${window.location.href}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
              >
                <span>WhatsApp</span>
              </a>
              <a
                href={`https://www.instagram.com/?url=${window.location.href}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-lg font-medium transition-colors"
              >
                <span>Instagram</span>
              </a>
              <a
                href={`mailto:?subject=Confira este artigo: Pensão Alimenticia: Direitos e Deveres&body=${window.location.href}`}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
              >
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="bg-gray-50 py-16">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-12 text-center">
            Artigos Relacionados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="card-depth p-6 bg-white">
              <span className="inline-block text-xs font-semibold text-[#5b9bd5] bg-blue-50 px-3 py-1 rounded-full mb-3">
                Direito de Família
              </span>
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                Divórcio: Tudo o que você precisa saber
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Guia completo sobre divórcio consensual e litigioso, partilha de bens e direitos dos filhos.
              </p>
              <Link href="/blog/divorcio" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm">
                Leia Mais →
              </Link>
            </article>

            <article className="card-depth p-6 bg-white">
              <span className="inline-block text-xs font-semibold text-[#5b9bd5] bg-blue-50 px-3 py-1 rounded-full mb-3">
                Direito Civil
              </span>
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                Partilha de Bens: Como Funciona
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Guia completo sobre os diferentes regimes de bens e como é feita a divisão patrimonial.
              </p>
              <button className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm">
                Leia Mais →
              </button>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
