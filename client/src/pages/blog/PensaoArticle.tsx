import { Link } from 'wouter';
import Breadcrumb from '@/components/Breadcrumb';
import { ArrowRight, MessageCircle, Mail, Instagram } from 'lucide-react';

export default function PensaoArticle() {
  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: 'Pensão Alimentícia' }
      ]} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-12 md:py-16">
        <div className="container">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Pensão Alimentícia: Direitos e Deveres
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl">
            Entenda como funciona a pensão alimentícia, quem tem direito e como calcular o valor justo
          </p>
          <p className="text-sm text-gray-400 mt-4">12 de Janeiro de 2026</p>
        </div>
      </section>

      {/* Article Content */}
      <article className="section-py bg-white">
        <div className="container max-w-3xl">
          {/* Introduction */}
          <div className="mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              A pensão alimentícia é uma obrigação legal de um cônjuge ou pai contribuir para o sustento do outro ou dos filhos. É um direito fundamental que garante dignidade e qualidade de vida. Este artigo apresenta tudo o que você precisa saber sobre pensão alimentícia: quem tem direito, como calcular e como reclamar.
            </p>
          </div>

          {/* Section 1 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">1. O que é Pensão Alimentícia?</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Pensão alimentícia é a obrigação legal de uma pessoa (alimentante) fornecer recursos financeiros para o sustento de outra (alimentado). É regulamentada pelo Código Civil e pela Lei de Alimentos (Lei nº 5.478/1968).
            </p>

            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4 mb-6">
              <p className="text-gray-700">
                <strong>Importante:</strong> A pensão alimentícia é um direito personalíssimo, ou seja, não pode ser renunciado ou transferido. Mesmo que o beneficiário renuncie, pode reivindicar depois.
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">2. Quem tem Direito à Pensão Alimentícia?</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Diversos grupos de pessoas têm direito a receber pensão alimentícia:
            </p>

            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4">
                <h3 className="font-bold text-[#1a2847] mb-2">Filhos Menores</h3>
                <p className="text-gray-700">
                  Ambos os pais têm obrigação de sustentar os filhos menores de idade, mesmo após separação ou divórcio.
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4">
                <h3 className="font-bold text-[#1a2847] mb-2">Filhos Maiores em Formação</h3>
                <p className="text-gray-700">
                  Filhos maiores de 18 anos têm direito se estiverem estudando e não tiverem renda própria.
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4">
                <h3 className="font-bold text-[#1a2847] mb-2">Cônjuge ou Ex-cônjuge</h3>
                <p className="text-gray-700">
                  O cônjuge que não tem renda suficiente pode receber pensão do outro durante o casamento ou após divórcio.
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4">
                <h3 className="font-bold text-[#1a2847] mb-2">Ascendentes (Pais, Avós)</h3>
                <p className="text-gray-700">
                  Pais e avós em situação de necessidade podem receber pensão dos filhos ou netos.
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4">
                <h3 className="font-bold text-[#1a2847] mb-2">Pessoas com Deficiência</h3>
                <p className="text-gray-700">
                  Pessoas com deficiência podem receber pensão vitalícia se não conseguem se sustentar.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">3. Como é Calculada a Pensão?</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Não existe percentual fixo para pensão alimentícia. O juiz considera diversos fatores:
            </p>

            <h3 className="font-bold text-[#1a2847] mb-3">Fatores Considerados:</h3>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>Renda do alimentante (quem paga)</li>
              <li>Necessidades do alimentado (quem recebe)</li>
              <li>Número de filhos ou dependentes</li>
              <li>Padrão de vida durante o casamento</li>
              <li>Outras obrigações do alimentante</li>
              <li>Capacidade de trabalho do alimentado</li>
            </ul>

            <div className="bg-gray-50 p-4 rounded mb-6">
              <h3 className="font-bold text-[#1a2847] mb-3">Exemplo Prático:</h3>
              <p className="text-gray-700 mb-3">
                Um pai com renda de R$ 5.000 e dois filhos menores pode ser condenado a pagar 30% de sua renda (R$ 1.500) como pensão alimentícia dividida entre os filhos.
              </p>
              <p className="text-gray-700 text-sm">
                <strong>Nota:</strong> Cada caso é único. O juiz analisa as circunstâncias específicas.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">4. Revisão da Pensão Alimentícia</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              A pensão alimentícia não é imutável. Pode ser revisada se houver mudança significativa nas circunstâncias:
            </p>

            <h3 className="font-bold text-[#1a2847] mb-3">Motivos para Aumentar a Pensão:</h3>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>Aumento de renda do alimentante</li>
              <li>Aumento de despesas do alimentado</li>
              <li>Nascimento de novo filho</li>
              <li>Inflação que reduz o poder de compra</li>
            </ul>

            <h3 className="font-bold text-[#1a2847] mb-3">Motivos para Reduzir a Pensão:</h3>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>Desemprego ou redução de renda do alimentante</li>
              <li>Filhos maiores que começam a trabalhar</li>
              <li>Morte de dependentes</li>
              <li>Melhora financeira do alimentado</li>
            </ul>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-gray-700">
                <strong>Importante:</strong> A revisão deve ser solicitada judicialmente. Não é permitido parar de pagar enquanto aguarda a decisão do juiz.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">5. Como Reclamar Pensão Alimentícia</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Se você tem direito a pensão alimentícia, existem dois caminhos:
            </p>

            <h3 className="font-bold text-[#1a2847] mb-3">Ação de Alimentos (Judicial)</h3>
            <p className="text-gray-700 mb-4">
              Você entra com ação judicial pedindo pensão alimentícia. O processo é mais rápido que outras ações (prioridade legal).
            </p>

            <h3 className="font-bold text-[#1a2847] mb-3">Passo a Passo:</h3>
            <ol className="space-y-3 text-gray-700 mb-6">
              <li className="flex gap-4">
                <span className="font-bold text-[#5b9bd5] flex-shrink-0">1.</span>
                <span>Procure um advogado ou Defensoria Pública</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-[#5b9bd5] flex-shrink-0">2.</span>
                <span>Reúna documentos (comprovante de renda, documentos do alimentante)</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-[#5b9bd5] flex-shrink-0">3.</span>
                <span>Protocole a ação no tribunal</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-[#5b9bd5] flex-shrink-0">4.</span>
                <span>Comparecimento em audiência</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-[#5b9bd5] flex-shrink-0">5.</span>
                <span>Sentença do juiz fixando o valor</span>
              </li>
            </ol>
          </section>

          {/* Section 6 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">6. O que Fazer se Não Recebe a Pensão</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Se o alimentante não paga a pensão, você tem direitos:
            </p>

            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4">
                <h3 className="font-bold text-[#1a2847] mb-2">Execução de Sentença</h3>
                <p className="text-gray-700">
                  Você pode pedir ao juiz que force o pagamento através de bloqueio de contas ou penhora de bens.
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4">
                <h3 className="font-bold text-[#1a2847] mb-2">Inscrição em Dívida Ativa</h3>
                <p className="text-gray-700">
                  A dívida pode ser inscrita em órgãos de proteção ao crédito (SPC/Serasa).
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4">
                <h3 className="font-bold text-[#1a2847] mb-2">Ação Criminal</h3>
                <p className="text-gray-700">
                  Não pagar pensão alimentícia é crime. O alimentante pode ser preso por até 3 meses.
                </p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white p-8 rounded-lg mb-10">
            <h2 className="font-serif text-2xl font-bold mb-4">Precisa de Orientação Profissional?</h2>
            <p className="text-gray-200 mb-6">
              Questões de pensão alimentícia exigem orientação especializada. Nossa equipe está pronta para ajudá-lo.
            </p>
            <button className="bg-[#5b9bd5] hover:bg-[#3d7ab8] text-white font-bold py-3 px-6 rounded transition-colors">
              Agende uma Consulta
            </button>
          </section>

          {/* Related Articles */}
          <section className="mb-10">
            <h3 className="font-serif text-2xl font-bold text-[#1a2847] mb-6">Artigos Relacionados</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link href="/blog/divorcio" className="p-4 border border-gray-200 rounded hover:shadow-lg transition-shadow">
                <p className="font-bold text-[#1a2847] mb-2">Divórcio: Tudo o que você precisa saber</p>
                <p className="text-sm text-gray-600">Guia completo sobre divórcio consensual e litigioso.</p>
              </Link>
              <Link href="/blog/guarda" className="p-4 border border-gray-200 rounded hover:shadow-lg transition-shadow">
                <p className="font-bold text-[#1a2847] mb-2">Guarda de Filhos: Compartilhada e Unilateral</p>
                <p className="text-sm text-gray-600">Conheça os tipos de guarda e direitos dos pais.</p>
              </Link>
            </div>
          </section>

          {/* Share Section */}
          <section className="border-t border-gray-200 pt-8">
            <p className="font-bold text-[#1a2847] mb-4">Compartilhe este artigo:</p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="https://wa.me/?text=Confira este artigo sobre Pensão Alimentícia: Direitos e Obrigações - https://wilkertezoto.com/blog/pensao"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a
                href="https://instagram.com/share?url=https://wilkertezoto.com/blog/pensao&quote=Confira este artigo sobre Pensão Alimentícia: Direitos e Obrigações"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded transition-colors"
              >
                <Instagram size={18} />
                Instagram
              </a>
              <a
                href="mailto:?subject=Pensão Alimentícia: Direitos e Obrigações&body=Confira este artigo sobre Pensão Alimentícia: Direitos e Obrigações - https://wilkertezoto.com/blog/pensao"
                className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded transition-colors"
              >
                <Mail size={18} />
                Email
              </a>
            </div>
          </section>

          {/* Back to Blog */}
          <div className="mt-12">
            <Link href="/blog" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium flex items-center gap-2 transition-colors">
              ← Voltar ao Blog
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
