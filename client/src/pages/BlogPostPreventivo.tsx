import { ArrowLeft, MessageCircle, Mail, Instagram } from 'lucide-react';
import { Link } from 'wouter';

export default function BlogPostPreventivo() {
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
            Direito Preventivo
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Direito Preventivo: A Importância de se Precaver Juridicamente
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Entenda por que antecipar problemas jurídicos é mais eficaz e econômico do que lidar com conflitos já instalados
          </p>
          <p className="text-gray-400 mt-6">
            Publicado em 8 de Fevereiro de 2026
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-white">
        <div className="container py-12">
          <div className="h-96 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/MhIUQNieXLZY0lFTeF48Jr-img-2_1770574697000_na1fn_cHJldmVudGl2by1sYXctYXJ0aWNsZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L01oSVVRTmllWExaWTBsRlRlRjQ4SnItaW1nLTJfMTc3MDU3NDY5NzAwMF9uYTFmbl9jSEpsZG1WdWRHbDJieTFzWVhjdFlYSjBhV05zWlEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=eOEqbcNxohQ5VIzhuefJGeIX~8u4CkCB~oi0H6WX-8zZcoR4VbBVtj9X9HyOzrUfJ5JxRjlHYgx5ObkMeLaOxd7brWpz~AZuvS9dlmwK8tTXvY3BnthH3U3hjqUFbw5gPuExj6kSw-iENSwjdJs5rMlYtX90CO4YBtFFFjsWITy8POczcksur~qT4syTeTrnXW~PkqRKVCfXW49PGAFShtRya-8X7M-cE7aQBhKSHbJw7t1kSx2WcT1HLdLJq~v-It7Rha3OvPxj5ZgF3KvgGB3pYsbRVdGR6CBLLovMu5Pae97mSqHyl0DJrKVvgLFIQPYbpYCyJdqqmF0t~L-9dw__"
              alt="Direito Preventivo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="bg-white py-16">
        <div className="container max-w-3xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-justify">
              O direito preventivo representa uma mudança de paradigma fundamental na forma como as pessoas e empresas lidam com questões jurídicas. Em vez de esperar que problemas surjam para então procurar soluções, a abordagem preventiva antecipa riscos, estrutura relacionamentos e protege direitos antes que conflitos se instalem.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              O Que é Direito Preventivo?
            </h2>
            <p className="text-justify">
              Direito preventivo é a prática de analisar cenários futuros, identificar potenciais problemas jurídicos e implementar medidas para evitá-los ou minimizar seus impactos. Trata-se de uma estratégia proativa que busca segurança jurídica através da prevenção, não da reação.
            </p>
            <p className="text-justify">
              Exemplos práticos incluem: elaboração cuidadosa de contratos, estruturação adequada de empresas, planejamento sucessório, proteção de propriedade intelectual e conformidade com regulamentações. Cada uma dessas ações previne futuros conflitos e economiza recursos significativos.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Por Que Prevenir é Mais Eficaz que Litigar
            </h2>
            <p className="text-justify">
              Litigação é custosa, demorada e emocionalmente desgastante. Um processo judicial pode levar anos, consumir recursos financeiros consideráveis e prejudicar relacionamentos comerciais. Em contraste, medidas preventivas são investimentos que protegem patrimônio e relacionamentos.
            </p>
            <p className="text-justify">
              Considere: um contrato bem elaborado custa uma fração do que custaria uma ação judicial para resolver uma disputa contratual. Um planejamento sucessório adequado evita conflitos familiares que poderiam destruir relacionamentos e patrimônio. Uma consultoria preventiva sobre conformidade regulatória protege a empresa de multas e sanções.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Áreas Essenciais de Prevenção Jurídica
            </h2>
            <p className="text-justify">
              <strong>Contratos e Acordos:</strong> Toda relação comercial ou pessoal relevante deve ser documentada com clareza. Um contrato bem redigido define direitos, obrigações e mecanismos de resolução de conflitos, prevenindo mal-entendidos.
            </p>
            <p className="text-justify">
              <strong>Estruturação Empresarial:</strong> Escolher a estrutura jurídica correta (CNPJ, tipo de sociedade) desde o início evita problemas fiscais, trabalhistas e de responsabilidade civil.
            </p>
            <p className="text-justify">
              <strong>Planejamento Sucessório:</strong> Organizar a transferência de bens e negócios antecipadamente previne conflitos familiares e otimiza a carga tributária.
            </p>
            <p className="text-justify">
              <strong>Conformidade Regulatória:</strong> Manter-se atualizado com leis e regulamentos aplicáveis ao seu negócio evita multas, sanções e processos administrativos.
            </p>
            <p className="text-justify">
              <strong>Proteção de Propriedade Intelectual:</strong> Registrar marcas, patentes e direitos autorais protege criações e inovações de apropriação indevida.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              O Papel do Advogado Preventivo
            </h2>
            <p className="text-justify">
              Um advogado que atua na prevenção não apenas resolve conflitos: ele os antecipa. Realiza auditorias jurídicas, identifica vulnerabilidades, propõe estruturações adequadas e acompanha mudanças legislativas que possam impactar seus clientes.
            </p>
            <p className="text-justify">
              Essa abordagem consultiva cria uma relação de confiança e parceria, onde o advogado funciona como conselheiro estratégico, não apenas como combatente em conflitos já instalados.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Considerações Finais
            </h2>
            <p className="text-justify">
              Investir em direito preventivo é investir em segurança, tranquilidade e eficiência. Seja você um empresário, profissional autônomo ou pessoa física, a consultoria jurídica preventiva protege seu patrimônio, seus relacionamentos e sua paz de espírito.
            </p>
            <p className="text-justify">
              A máxima popular diz: "é melhor prevenir do que remediar". No direito, essa verdade é ainda mais profunda. Prevenir não apenas economiza recursos: protege o que você construiu e abre caminho para crescimento seguro e sustentável.
            </p>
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
                Ajude outros a conhecer a importância do direito preventivo
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href={`https://wa.me/?text=Confira este artigo: Direito Preventivo: A Importância de se Precaver Juridicamente - ${window.location.href}`}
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
                href={`mailto:?subject=Confira este artigo: Direito Preventivo&body=${window.location.href}`}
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
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/blog/divorcio">
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-2">
                    Divórcio: Tudo o que você precisa saber
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Guia completo sobre divórcio consensual, litigioso e seus impactos legais
                  </p>
                </div>
              </div>
            </Link>
            <Link href="/blog/pensao-alimenticia">
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-2">
                    Pensão Alimentícia: Direitos e Deveres
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Entenda como funciona a pensão alimentícia e seus aspectos legais
                  </p>
                </div>
              </div>
            </Link>
            <Link href="/blog/guarda">
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-2">
                    Guarda de Filhos: Compartilhada e Unilateral
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Diferenças e implicações legais de cada tipo de guarda
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-16">
        <div className="container text-center">
          <h2 className="font-serif text-4xl font-bold mb-4">
            Precisa de Consultoria Jurídica Preventiva?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco para uma avaliação de seus riscos jurídicos e estruturação preventiva
          </p>
          <Link href="/contato">
            <span className="inline-block btn-primary">
              Agendar Consulta
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
