import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function BlogPost() {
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
            Divórcio: Tudo o que você precisa saber
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Guia completo sobre divórcio consensual e litigioso, partilha de bens e direitos dos filhos
          </p>
          <p className="text-gray-400 mt-6">
            Publicado em 10 de Janeiro de 2026
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-white">
        <div className="container py-12">
          <div className="h-96 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/BIhQSodZhMdvXst6ajdlpP-img-1_1770566371000_na1fn_ZGl2b3JjaW8tYXJ0aWNsZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L0JJaFFTb2RaaE1kdlhzdDZhamRscFAtaW1nLTFfMTc3MDU2NjM3MTAwMF9uYTFmbl9aR2wyYjNKamFXOHRZWEowYVdOc1pRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=P20cceNIqWXYMqT5ZHociNGEZHYKbl8P9sXbIph1IgWGwphdXJ6V74WC0A9~bizfQRnwIvjjQPibPNfDJAMdLsWkKxkzIXqLDRzw3qv39sT5GgVryDQfU65ylK8pWcrfa-JuILDwkL9fQy5ofjvWtogz4na3Ri87Glhd9VJTj~TiZcd3MqI6QAJCVG6yx58Xu6VBTkeSOLGxvly2KQ91PprFp~9WUKBu4Zy8ffDYkYkEgqoIoSrB1seX-goAdmsxCa-eoA2oWXFUqCuzcrViWE~Ed0VpuLPxyw4BiB2AQQ73~xS6mcAbi5dWfxGU8hCOcxWTRKeggpymrc06atKnzw__"
              alt="Divórcio"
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
              O divórcio é um tema que envolve não apenas questões jurídicas, mas também aspectos emocionais, familiares e patrimoniais extremamente relevantes. Encerrar um casamento exige informação, planejamento e orientação adequada, pois as decisões tomadas nesse momento produzem efeitos que podem acompanhar as partes por muitos anos. Compreender cada etapa do divórcio é fundamental para evitar conflitos desnecessários e prejuízos futuros.
            </p>

            {/* Section 1 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              O que é o divórcio e o que ele representa juridicamente
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O divórcio é o ato jurídico que dissolve definitivamente o casamento civil, encerrando os deveres conjugais como fidelidade e coabitação. Diferentemente da separação, o divórcio rompe de forma definitiva o vínculo matrimonial, permitindo que as partes contraiam novo casamento, caso desejem.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Desde a Emenda Constitucional nº 66, o ordenamento jurídico brasileiro simplificou significativamente o acesso ao divórcio. Não existe mais exigência de prazo mínimo de casamento nem a necessidade de comprovação de separação anterior. Basta a manifestação de vontade de um ou de ambos os cônjuges para que o divórcio possa ser requerido, reforçando o caráter de direito potestativo, ou seja, ninguém é obrigado a permanecer casado contra a própria vontade.
            </p>

            {/* Section 2 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Tipos de divórcio e suas diferenças práticas
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O divórcio pode se apresentar de formas distintas, e a escolha do caminho adequado impacta diretamente no tempo, no custo e no desgaste emocional do procedimento.
            </p>

            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Divórcio Consensual</h3>
              <p className="text-gray-700 leading-relaxed">
                No divórcio consensual, as partes dialogam e chegam a um acordo sobre todos os pontos relevantes. Isso inclui a partilha dos bens, eventual pensão alimentícia, guarda dos filhos, regime de convivência e até a manutenção ou alteração do nome de casado. Quando há consenso, o procedimento tende a ser mais rápido, menos oneroso e emocionalmente mais saudável, preservando inclusive a comunicação entre os pais quando existem filhos.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-400 p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Divórcio Litigioso</h3>
              <p className="text-gray-700 leading-relaxed">
                Já no divórcio litigioso, não há acordo entre os cônjuges. As divergências podem envolver questões patrimoniais, guarda, alimentos ou até mesmo a própria resistência de uma das partes em aceitar o fim do casamento. Nesses casos, o Poder Judiciário assume um papel decisório, analisando provas, ouvindo as partes e fixando as condições do divórcio por meio de sentença. Trata-se de um caminho mais longo e desgastante, que exige estratégia jurídica sólida e acompanhamento técnico constante.
              </p>
            </div>

            {/* Section 3 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Divórcio judicial e divórcio em cartório
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O divórcio pode ocorrer tanto pela via judicial quanto pela via extrajudicial. O divórcio em cartório, formalizado por escritura pública, é possível quando existe consenso entre as partes, não há filhos menores ou incapazes e ambas estão assistidas por advogado. Essa modalidade se destaca pela rapidez e simplicidade, muitas vezes sendo concluída em poucos dias.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              O divórcio judicial, por sua vez, é obrigatório quando existem filhos menores ou incapazes ou quando não há acordo entre os cônjuges. Nessa hipótese, o juiz analisará todas as questões envolvidas, sempre com atenção especial à proteção dos interesses dos filhos. Mesmo no divórcio consensual judicial, a homologação pelo Judiciário garante segurança jurídica às decisões tomadas pelo casal.
            </p>

            {/* Section 4 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Partilha de bens e impactos patrimoniais
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A partilha de bens é um dos pontos mais sensíveis do divórcio. O regime de bens escolhido no casamento define como o patrimônio será dividido. Na comunhão parcial, regra mais comum no Brasil, comunicam-se os bens adquiridos durante o casamento. Na comunhão universal, todo o patrimônio é partilhável, com algumas exceções. Na separação de bens, cada cônjuge mantém o que está em seu nome. Já na participação final nos aquestos, há regras específicas que exigem análise técnica detalhada.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Uma avaliação jurídica cuidadosa evita erros comuns, como a exclusão indevida de bens, a partilha desigual ou a assunção de dívidas que não deveriam ser suportadas por uma das partes. Muitas vezes, decisões tomadas sem orientação adequada geram prejuízos financeiros irreversíveis.
            </p>

            {/* Section 5 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Filhos, guarda e pensão alimentícia
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Quando existem filhos, o divórcio encerra o casamento, mas não encerra a parentalidade. Ambos os pais continuam responsáveis pelo cuidado, sustento e desenvolvimento dos filhos. A guarda compartilhada é a regra no ordenamento jurídico brasileiro, pois busca garantir a convivência equilibrada com ambos os genitores, sempre observando o melhor interesse da criança.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              A pensão alimentícia é fixada com base no binômio necessidade e possibilidade. Isso significa que se analisa, de um lado, as necessidades do filho, como alimentação, educação, saúde e lazer, e de outro, a capacidade financeira de quem irá pagar. Cada caso deve ser analisado individualmente, evitando valores insuficientes ou excessivos.
            </p>

            {/* Section 6 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              A importância da orientação jurídica no divórcio
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              O divórcio é um momento de ruptura, mas também de reorganização da vida. Uma assessoria jurídica qualificada garante que direitos sejam preservados, deveres corretamente definidos e decisões tomadas com consciência e segurança. Além disso, uma condução estratégica pode reduzir conflitos, acelerar o procedimento e proteger o patrimônio e a relação familiar, especialmente quando há filhos envolvidos.
            </p>

            {/* Section 7 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Considerações finais
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              O divórcio é um direito assegurado pela lei e, quando bem conduzido, pode representar um recomeço mais equilibrado e seguro. Informação, planejamento e apoio profissional são elementos essenciais para atravessar esse processo com dignidade, clareza e tranquilidade.
            </p>
          </article>

          {/* CTA */}
          <div className="mt-16 p-8 bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white rounded-lg">
            <h3 className="font-serif text-2xl font-bold mb-3">
              Precisa de orientação jurídica?
            </h3>
            <p className="text-gray-200 mb-6">
              Agende uma consulta com nosso especialista em Direito de Família e receba orientação personalizada para seu caso.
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
                href={`https://wa.me/?text=Confira este artigo: Divórcio: Tudo o que você precisa saber - ${window.location.href}`}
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
                href={`mailto:?subject=Confira este artigo: Divórcio: Tudo o que você precisa saber&body=${window.location.href}`}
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
                Pensão Alimentícia: Direitos e Deveres
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Entenda como funciona a pensão alimentícia, quem tem direito e como calcular o valor justo.
              </p>
              <button className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm">
                Leia Mais →
              </button>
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
