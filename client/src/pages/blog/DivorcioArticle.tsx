import { Link } from 'wouter';
import Breadcrumb from '@/components/Breadcrumb';
import { ArrowRight, MessageCircle, Mail, Instagram } from 'lucide-react';

export default function DivorcioArticle() {
  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: 'Divórcio' }
      ]} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-12 md:py-16">
        <div className="container">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Divórcio: Tudo o que você precisa saber
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl">
            Guia completo sobre divórcio consensual e litigioso, partilha de bens e direitos dos filhos
          </p>
          <p className="text-sm text-gray-400 mt-4">10 de Janeiro de 2026</p>
        </div>
      </section>

      {/* Article Content */}
      <article className="section-py bg-white">
        <div className="container max-w-3xl">
          {/* Introduction */}
          <div className="mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              O divórcio é um processo legal que encerra o vínculo matrimonial. Embora seja uma situação delicada, a legislação brasileira oferece mecanismos para que o processo seja justo, protegendo os direitos de ambas as partes e dos filhos. Este artigo apresenta um guia completo sobre os tipos de divórcio, procedimentos legais e seus direitos.
            </p>
          </div>

          {/* Section 1 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">1. Tipos de Divórcio</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              A legislação brasileira reconhece dois tipos principais de divórcio, cada um com procedimentos e características específicas:
            </p>
            
            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4 mb-6">
              <h3 className="font-bold text-[#1a2847] mb-2">Divórcio Consensual</h3>
              <p className="text-gray-700">
                Quando ambos os cônjuges concordam em se divorciar e nos termos do divórcio. É o processo mais rápido e menos custoso. Pode ser realizado de forma administrativa (extrajudicial) ou judicial.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4 mb-6">
              <h3 className="font-bold text-[#1a2847] mb-2">Divórcio Litigioso</h3>
              <p className="text-gray-700">
                Quando há discordância entre os cônjuges sobre os termos do divórcio. Um juiz decide sobre partilha de bens, guarda dos filhos e pensão alimentícia. É mais longo e custoso.
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">2. Divórcio Extrajudicial (Consensual)</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              O divórcio extrajudicial é a forma mais rápida e econômica quando ambos os cônjuges concordam. É realizado em cartório, sem necessidade de ir ao tribunal.
            </p>

            <h3 className="font-bold text-[#1a2847] mb-3">Requisitos:</h3>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>Ambos os cônjuges maiores de idade e capazes</li>
              <li>Acordo sobre partilha de bens</li>
              <li>Acordo sobre guarda dos filhos (se houver)</li>
              <li>Acordo sobre pensão alimentícia (se houver)</li>
              <li>Ambos comparecendo pessoalmente ao cartório</li>
            </ul>

            <h3 className="font-bold text-[#1a2847] mb-3">Vantagens:</h3>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>Processo rápido (dias ou semanas)</li>
              <li>Custos reduzidos</li>
              <li>Sem necessidade de advogado (recomendado ter)</li>
              <li>Mantém privacidade do casal</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">3. Partilha de Bens</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              A partilha de bens é um dos pontos mais importantes do divórcio. A lei estabelece como os bens adquiridos durante o casamento devem ser divididos:
            </p>

            <div className="bg-gray-50 p-4 rounded mb-6">
              <h3 className="font-bold text-[#1a2847] mb-3">Regimes de Bens:</h3>
              <ul className="space-y-3 text-gray-700">
                <li><strong>Comunhão Parcial:</strong> Bens adquiridos durante o casamento são divididos igualmente. Bens anteriores ao casamento permanecem com o proprietário.</li>
                <li><strong>Comunhão Universal:</strong> Todos os bens, anteriores ou posteriores ao casamento, são divididos igualmente.</li>
                <li><strong>Separação de Bens:</strong> Cada cônjuge mantém seus bens. Não há divisão.</li>
              </ul>
            </div>

            <p className="text-gray-700 mb-4 leading-relaxed">
              O importante é documentar todos os bens, débitos e obrigações para garantir uma divisão justa.
            </p>
          </section>

          {/* Section 4 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">4. Guarda dos Filhos</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              A guarda dos filhos é decidida considerando o melhor interesse da criança. Existem diferentes tipos de guarda:
            </p>

            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4">
                <h3 className="font-bold text-[#1a2847] mb-2">Guarda Compartilhada</h3>
                <p className="text-gray-700">
                  Ambos os pais compartilham responsabilidades e decisões sobre a criança. É cada vez mais comum e favorecida pela lei.
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-4">
                <h3 className="font-bold text-[#1a2847] mb-2">Guarda Unilateral</h3>
                <p className="text-gray-700">
                  Um dos pais tem a guarda, mas o outro mantém direito de visita e participação nas decisões importantes.
                </p>
              </div>
            </div>

            <p className="text-gray-700 mb-4 leading-relaxed">
              O juiz considera fatores como: vínculo afetivo, capacidade de cuidado, estabilidade financeira e vontade da criança (se maior de 12 anos).
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">5. Pensão Alimentícia</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              A pensão alimentícia é a obrigação de um cônjuge (geralmente o que ganha mais) contribuir para o sustento do outro e dos filhos após o divórcio.
            </p>

            <h3 className="font-bold text-[#1a2847] mb-3">Cálculo da Pensão:</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Não existe percentual fixo. O juiz considera: renda de ambos, necessidades do beneficiário, número de filhos e padrão de vida durante o casamento.
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-gray-700">
                <strong>Importante:</strong> A pensão alimentícia pode ser revisada se houver mudança significativa nas circunstâncias (desemprego, aumento de renda, etc.).
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-4">6. Passo a Passo do Divórcio Consensual</h2>
            <ol className="space-y-4 text-gray-700">
              <li className="flex gap-4">
                <span className="font-bold text-[#5b9bd5] flex-shrink-0">1.</span>
                <span><strong>Acordo entre os cônjuges:</strong> Ambos concordam em todos os termos do divórcio.</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-[#5b9bd5] flex-shrink-0">2.</span>
                <span><strong>Procuração (opcional):</strong> Se um cônjuge não puder comparecer, pode dar procuração.</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-[#5b9bd5] flex-shrink-0">3.</span>
                <span><strong>Comparecimento ao cartório:</strong> Ambos comparecem com documentos (RG, CPF, certidão de casamento).</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-[#5b9bd5] flex-shrink-0">4.</span>
                <span><strong>Assinatura da escritura:</strong> O tabelião redige e ambos assinam a escritura de divórcio.</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-[#5b9bd5] flex-shrink-0">5.</span>
                <span><strong>Registro em cartório:</strong> O divórcio é registrado oficialmente.</span>
              </li>
            </ol>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white p-8 rounded-lg mb-10">
            <h2 className="font-serif text-2xl font-bold mb-4">Precisa de Orientação Profissional?</h2>
            <p className="text-gray-200 mb-6">
              O divórcio é um momento delicado que exige cuidado com seus direitos. Nossa equipe está pronta para orientá-lo em todo o processo.
            </p>
            <button className="bg-[#5b9bd5] hover:bg-[#3d7ab8] text-white font-bold py-3 px-6 rounded transition-colors">
              Agende uma Consulta
            </button>
          </section>

          {/* Related Articles */}
          <section className="mb-10">
            <h3 className="font-serif text-2xl font-bold text-[#1a2847] mb-6">Artigos Relacionados</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link href="/blog/pensao-alimenticia" className="p-4 border border-gray-200 rounded hover:shadow-lg transition-shadow">
                <p className="font-bold text-[#1a2847] mb-2">Pensão Alimentícia: Direitos e Deveres</p>
                <p className="text-sm text-gray-600">Entenda como funciona a pensão alimentícia e seus direitos.</p>
              </Link>
              <Link href="/blog/guarda" className="p-4 border border-gray-200 rounded hover:shadow-lg transition-shadow">
                <p className="font-bold text-[#1a2847] mb-2">Guarda de Filhos: Compartilhada e Unilateral</p>
                <p className="text-sm text-gray-600">Conheça os tipos de guarda e como a lei protege as crianças.</p>
              </Link>
            </div>
          </section>

          {/* Share Section */}
          <section className="border-t border-gray-200 pt-8">
            <p className="font-bold text-[#1a2847] mb-4">Compartilhe este artigo:</p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="https://wa.me/?text=Confira este artigo sobre Divórcio: Tudo o que você precisa saber - https://wilkertezoto.com/blog/divorcio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a
                href="https://instagram.com/share?url=https://wilkertezoto.com/blog/divorcio&quote=Confira este artigo sobre Divórcio: Tudo o que você precisa saber"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded transition-colors"
              >
                <Instagram size={18} />
                Instagram
              </a>
              <a
                href="mailto:?subject=Divórcio: Tudo o que você precisa saber&body=Confira este artigo sobre Divórcio: Tudo o que você precisa saber - https://wilkertezoto.com/blog/divorcio"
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
