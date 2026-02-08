import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function BlogPostConsumidorCompleto() {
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
            Direito do Consumidor
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Direitos do Consumidor: O que você precisa saber
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Conheça seus direitos fundamentais como consumidor e saiba como se proteger contra práticas abusivas
          </p>
          <p className="text-gray-400 mt-6">
            Publicado em 15 de Janeiro de 2026
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-white">
        <div className="container py-12">
          <div className="h-96 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/NvpQS8bUhHRbflYNQ4bI3D-img-1_1770575910000_na1fn_Y29uc3VtaWRvci1ub3ZvLnBuZw__?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L052cFFTOGJVaEhSYmZsWU5RNGJJM0QtaW1nLTFfMTc3MDU3NTkxMDAwMF9uYTFmbl9ZMjl1YzNWdGFXUnZjaTFrYVhKbGFYUnZjeTFoY25ScFkyeGwucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Wl-UlT3uWQ7EvMV~Oj8ew~dTRZyDw8wKwCkik9-jZVfV1FK6z17hunKYAaWJN17UfvLWqQXfvggBYAG0udOyjzZqpOTSuG7-MueOighHC8VhlpRI5D2IGD8JFR-PlXv3eAdYP2CwGGt6raqLgHWseM6G6t60vCIFSpyzhYWMcIIDm0n~2Cj0J95WufqJqoaUDyTP6ayPo65x49uj4Ji1bB18nZA9RdwrihAiL1y5rL9vkXk2JNcKZ28GcUFD1qdEaoOd-WFy4w0PN7p26jzn09wstGfa8Mvym5Svk7yJ4T1tDwvfCmq96EaXAw7hUBmdYN6ImvVG6OCtnz8l85B3YA__"
              alt="Direitos do Consumidor"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="bg-white py-16">
        <div className="container max-w-3xl">
          <article className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-8 italic border-l-4 border-[#5b9bd5] pl-6 py-4 bg-blue-50">
              O Código de Defesa do Consumidor é uma das leis mais importantes do Brasil, estabelecendo direitos fundamentais para quem compra produtos ou contrata serviços. Compreender esses direitos é essencial para se proteger contra práticas abusivas e garantir que você seja tratado com justiça e respeito.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Direitos Fundamentais do Consumidor
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O Código de Defesa do Consumidor estabelece direitos fundamentais que protegem todos os consumidores:
            </p>

            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Seus Direitos Básicos</h3>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• Proteção da vida, saúde e segurança</li>
                <li>• Educação e informação sobre produtos e serviços</li>
                <li>• Proteção contra publicidade enganosa</li>
                <li>• Proteção contra práticas abusivas</li>
                <li>• Direito de arrependimento (7 dias)</li>
                <li>• Direito à qualidade e segurança</li>
                <li>• Direito à indenização por danos</li>
              </ul>
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Garantia de Produtos: O que você precisa saber
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Todo produto tem direito a garantia. Existem dois tipos de garantia:
            </p>

            <h3 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              Garantia Legal
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              A garantia legal é obrigatória e oferecida por lei. Para produtos duráveis (eletrodomésticos, eletrônicos), a garantia é de 30 dias. Se o defeito aparecer neste período, o consumidor tem direito a trocar o produto ou receber reembolso. Além disso, se o defeito aparecer nos primeiros 3 meses, presume-se que já existia no momento da compra, cabendo ao fornecedor comprovar o contrário.
            </p>

            <h3 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              Garantia Estendida
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Muitos fornecedores oferecem garantia estendida além da legal. Esta é opcional e deve ser claramente informada ao consumidor. Se você contratar garantia estendida, o fornecedor é obrigado a cumprir todas as condições acordadas.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Práticas Abusivas: Reconheça e Denuncie
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O Código de Defesa do Consumidor proíbe diversas práticas abusivas:
            </p>

            <div className="bg-red-50 border-l-4 border-red-400 p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Práticas Proibidas</h3>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• Recusar atendimento sem justificativa</li>
                <li>• Cobrar valores não previamente acordados</li>
                <li>• Condicionar venda a compra de outro produto</li>
                <li>• Impor multas ou taxas abusivas</li>
                <li>• Enviar produtos não solicitados</li>
                <li>• Fazer publicidade enganosa</li>
                <li>• Explorar a ignorância do consumidor</li>
                <li>• Colocar cláusulas abusivas em contratos</li>
              </ul>
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Direito de Arrependimento
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Você tem direito de se arrepender de uma compra feita a distância (online, telefone, catálogo) dentro de 7 dias, sem necessidade de justificativa. O fornecedor deve devolver o dinheiro ou trocar o produto. Este direito não se aplica a compras em lojas físicas, alimentos perecíveis ou produtos personalizados.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Publicidade Enganosa e Propaganda Abusiva
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A publicidade enganosa é aquela que induz o consumidor a erro sobre características essenciais do produto. Exemplos incluem:
            </p>
            <ul className="text-gray-700 leading-relaxed space-y-2 mb-6">
              <li>• Afirmar que um produto cura doenças sem comprovação</li>
              <li>• Omitir informações importantes sobre o produto</li>
              <li>• Usar imagens enganosas que não correspondem ao produto real</li>
              <li>• Prometer resultados impossíveis</li>
              <li>• Fazer comparações falsas com concorrentes</li>
            </ul>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Responsabilidade do Fornecedor
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              O fornecedor é responsável pela qualidade e segurança do produto ou serviço oferecido. Se o produto causar dano ao consumidor (lesão corporal, morte, dano material), o fornecedor é obrigado a indenizar. Esta responsabilidade é objetiva, ou seja, não é necessário provar culpa ou negligência do fornecedor.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Como Reclamar e Buscar Indenização
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Se você foi prejudicado como consumidor, existem várias formas de reclamar:
            </p>
            <ul className="text-gray-700 leading-relaxed space-y-2 mb-6">
              <li>• Reclamação direta com o fornecedor</li>
              <li>• Reclamação no PROCON (Programa de Proteção ao Consumidor)</li>
              <li>• Ação na Justiça Cível (Juizado Especial ou ação ordinária)</li>
              <li>• Ação coletiva (quando afeta múltiplos consumidores)</li>
              <li>• Denúncia ao Ministério Público</li>
            </ul>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Proteção em Compras Online
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Compras online têm proteção especial. O fornecedor deve:
            </p>
            <ul className="text-gray-700 leading-relaxed space-y-2 mb-6">
              <li>• Fornecer informações claras sobre o produto</li>
              <li>• Informar o preço total, incluindo frete e impostos</li>
              <li>• Garantir a segurança das transações</li>
              <li>• Entregar o produto no prazo prometido</li>
              <li>• Permitir o direito de arrependimento de 7 dias</li>
              <li>• Oferecer atendimento ao cliente acessível</li>
            </ul>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              A Importância de Orientação Jurídica
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Quando você é prejudicado como consumidor, contar com orientação jurídica especializada é fundamental. Um advogado experiente em direito do consumidor pode ajudar a identificar violações de seus direitos, negociar com o fornecedor e, se necessário, ingressar com ação judicial para buscar indenização adequada.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Considerações Finais
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Seus direitos como consumidor são protegidos por lei. Conhecê-los e saber como exercê-los é essencial para se proteger contra práticas abusivas e garantir que você seja tratado com justiça. Não hesite em buscar ajuda jurídica quando necessário.
            </p>
          </article>

          {/* CTA */}
          <div className="mt-16 p-8 bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white rounded-lg">
            <h3 className="font-serif text-2xl font-bold mb-3">
              Foi prejudicado como consumidor?
            </h3>
            <p className="text-gray-200 mb-6">
              Agende uma consulta com nosso especialista em Direito do Consumidor e receba orientação sobre como proteger seus direitos.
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
                Ajude outros consumidores a conhecer seus direitos
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href={`https://wa.me/?text=Confira este artigo: Direitos do Consumidor: O que você precisa saber - ${window.location.href}`}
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
                href={`mailto:?subject=Confira este artigo: Direitos do Consumidor: O que você precisa saber&body=${window.location.href}`}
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
            <Link href="/blog/superendividamento" className="block">
              <article className="card-depth p-6 bg-white hover:shadow-lg transition-shadow cursor-pointer h-full">
                <span className="inline-block text-xs font-semibold text-[#5b9bd5] bg-blue-50 px-3 py-1 rounded-full mb-3">
                  Direito do Consumidor
                </span>
                <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                  Superendividamento e Repactuação de Dívidas
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Entenda como o Judiciário protege consumidores superendividados e como renegociar dívidas.
                </p>
                <span className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm">
                  Leia Mais →
                </span>
              </article>
            </Link>

            <Link href="/blog/fraude-digital" className="block">
              <article className="card-depth p-6 bg-white hover:shadow-lg transition-shadow cursor-pointer h-full">
                <span className="inline-block text-xs font-semibold text-[#5b9bd5] bg-blue-50 px-3 py-1 rounded-full mb-3">
                  Direito do Consumidor
                </span>
                <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                  Golpes Digitais e Fraudes Bancárias
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Saiba como se proteger contra fraudes e qual é a responsabilidade dos bancos.
                </p>
                <span className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm">
                  Leia Mais →
                </span>
              </article>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
