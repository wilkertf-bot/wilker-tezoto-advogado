import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function BlogPostGuarda() {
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
            Guarda de Filhos: Compartilhada, Unilateral e suas Diferenças
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Entenda os tipos de guarda, direitos e deveres dos pais, e como a lei protege os interesses das crianças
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
              src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/BIhQSodZhMdvXst6ajdlpP-img-3_1770566359000_na1fn_Z3VhcmRhLWZpbGhvcy1hcnRpY2xl.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L0JJaFFTb2RaaE1kdlhzdDZhamRscFAtaW1nLTNfMTc3MDU2NjM1OTAwMF9uYTFmbl9aM1ZoY21SaExXWnBiR2h2Y3kxaGNuUnBZMnhsLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=hqWUpn4OvWaPKzWXepziEL55zKaT527~QMrDdETvVcXsfUPdbPyPabiKitfkCYbkDo2~lurlmlN68BoTBr3V26VAGx24e3PB~nOn1XaDgIa2ebLFgNOinXSzGt2npFtrKJb2nMcZQMty4WdcQl071EkjsMEZdta2egxvvZHMn6Atx1UnwVi4lDehKrONOq5tFTb8IsCoVSsF9hz6fHl3cLJBwe0MmsHU42d6M4Gxo9RQy3IuDHFDVIBQ7nokaRos9prNeTrSEXjhfggqL7GGRj5IQKqgF9cL89fIFn3YhTBEYURDigeRyT9-P0SMrSXLTcwryp~H4-R~HdhV7NwBcg__"
              alt="Guarda de Filhos"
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
              A guarda de filhos é uma das questões mais delicadas e importantes em processos de separação ou divórcio. Ela determina com quem a criança viverá e quem terá a responsabilidade de tomar decisões sobre sua educação, saúde e bem-estar. A lei brasileira reconhece diferentes modalidades de guarda, cada uma com características, direitos e deveres específicos. Compreender essas diferenças é fundamental para proteger os interesses da criança e garantir que ambos os pais possam manter relacionamento significativo com seus filhos.
            </p>

            {/* Section 1 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              O que é guarda e sua importância legal
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A guarda é o direito e o dever de cuidar de uma criança, tomando decisões sobre sua vida diária, educação, saúde e bem-estar. Ela envolve responsabilidades práticas (alimentação, higiene, educação) e legais (autorizar viagens, procedimentos médicos, escolha de escola). A guarda não é um prêmio para o pai ou mãe, mas uma responsabilidade centrada no melhor interesse da criança.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              O ordenamento jurídico brasileiro, especialmente através do Código Civil e do Estatuto da Criança e do Adolescente (ECA), estabelece que a guarda deve ser exercida de forma a garantir o desenvolvimento saudável, seguro e equilibrado da criança. A lei presume que é do interesse da criança manter contato com ambos os pais, o que levou à preferência legal pela guarda compartilhada.
            </p>

            {/* Section 2 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Guarda Compartilhada: Conceito e Características
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A guarda compartilhada, também chamada de guarda conjunta, é aquela em que ambos os pais exercem de forma igualitária a responsabilidade sobre a criança. Isso significa que ambos têm direito de tomar decisões importantes sobre educação, saúde, religião e outros aspectos relevantes da vida da criança. A guarda compartilhada não significa necessariamente que a criança passa exatamente 50% do tempo com cada pai, mas que ambos têm poder de decisão equivalente.
            </p>

            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Características da Guarda Compartilhada</h3>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• Ambos os pais têm poder de decisão sobre questões importantes</li>
                <li>• Responsabilidade compartilhada pela educação, saúde e bem-estar</li>
                <li>• Possibilidade de diferentes arranjos de convivência (50/50, alternado, etc.)</li>
                <li>• Ambos os pais têm direito de receber informações sobre a criança</li>
                <li>• Custos de manutenção são divididos proporcionalmente à renda</li>
                <li>• Favorece o contato contínuo da criança com ambos os pais</li>
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              A guarda compartilhada é considerada pela lei a melhor opção quando ambos os pais têm capacidade de exercê-la adequadamente. Ela reconhece que a criança tem direito ao relacionamento com ambos os genitores e que ambos têm responsabilidades iguais em relação ao filho.
            </p>

            {/* Section 3 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Guarda Unilateral: Conceito e Características
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A guarda unilateral é aquela em que apenas um dos pais exerce a responsabilidade principal sobre a criança, tendo o direito de tomar decisões sobre sua vida. O outro pai, neste caso, mantém o direito de visita e convivência, mas não participa das decisões importantes sobre educação, saúde e bem-estar.
            </p>

            <div className="bg-red-50 border-l-4 border-red-400 p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Características da Guarda Unilateral</h3>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• Um dos pais exerce a guarda e poder de decisão principal</li>
                <li>• O outro pai mantém direito de visita e convivência</li>
                <li>• Decisões importantes são tomadas pelo guardião</li>
                <li>• O pai não-guardião paga pensão alimentícia</li>
                <li>• Pode ser modificada se circunstâncias mudarem significativamente</li>
                <li>• Aplicada quando há impossibilidade de guarda compartilhada</li>
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              A guarda unilateral é concedida quando há situações que impedem a guarda compartilhada, como falta de consenso entre os pais, incapacidade de um deles, ou quando é demonstrado que é do interesse da criança. Mesmo na guarda unilateral, a lei busca preservar o relacionamento da criança com ambos os pais.
            </p>

            {/* Section 4 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Diferenças Fundamentais entre Guarda Compartilhada e Unilateral
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              As diferenças entre guarda compartilhada e unilateral são significativas e afetam diretamente a vida da criança e dos pais:
            </p>

            <div className="overflow-x-auto my-8">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#1a2847] text-white">
                    <th className="border border-gray-300 p-4 text-left font-semibold">Aspecto</th>
                    <th className="border border-gray-300 p-4 text-left font-semibold">Guarda Compartilhada</th>
                    <th className="border border-gray-300 p-4 text-left font-semibold">Guarda Unilateral</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-4 font-semibold text-gray-700">Poder de Decisão</td>
                    <td className="border border-gray-300 p-4 text-gray-700">Ambos os pais decidem juntos</td>
                    <td className="border border-gray-300 p-4 text-gray-700">Apenas o guardião decide</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-4 font-semibold text-gray-700">Residência Principal</td>
                    <td className="border border-gray-300 p-4 text-gray-700">Pode variar ou ser alternada</td>
                    <td className="border border-gray-300 p-4 text-gray-700">Com o guardião</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-4 font-semibold text-gray-700">Pensão Alimentícia</td>
                    <td className="border border-gray-300 p-4 text-gray-700">Dividida proporcionalmente</td>
                    <td className="border border-gray-300 p-4 text-gray-700">Paga pelo não-guardião</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-4 font-semibold text-gray-700">Contato com Ambos</td>
                    <td className="border border-gray-300 p-4 text-gray-700">Contato frequente e equilibrado</td>
                    <td className="border border-gray-300 p-4 text-gray-700">Direito de visita regulado</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-4 font-semibold text-gray-700">Preferência Legal</td>
                    <td className="border border-gray-300 p-4 text-gray-700">Preferida quando possível</td>
                    <td className="border border-gray-300 p-4 text-gray-700">Quando compartilhada não é viável</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Section 5 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Direitos e Deveres dos Pais na Guarda Compartilhada
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Na guarda compartilhada, ambos os pais têm direitos e deveres equivalentes. Têm o direito de participar de decisões sobre educação, escolha de escola, procedimentos médicos, religião e outras questões importantes. Também têm o direito de receber informações sobre a criança, participar de reuniões escolares e acompanhar seu desenvolvimento.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Como deveres, ambos os pais devem contribuir financeiramente para o sustento da criança, proporcional à sua renda. Devem cooperar mutuamente para facilitar o convívio da criança com o outro pai, respeitar as decisões conjuntas e agir sempre no melhor interesse da criança. A falta de cooperação ou comportamento prejudicial pode levar à modificação da guarda.
            </p>

            {/* Section 6 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Direitos e Deveres dos Pais na Guarda Unilateral
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O pai ou mãe que exerce a guarda unilateral tem o direito de tomar decisões sobre a vida da criança e o dever de cuidar de seu bem-estar, educação e saúde. Tem o direito de receber pensão alimentícia do outro pai para contribuir com as despesas.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              O pai ou mãe não-guardião tem o direito de visita e convivência com a criança, direito de receber informações sobre sua saúde e educação, e direito de participar de decisões urgentes que afetem a criança. Como dever, deve pagar pensão alimentícia regularmente e respeitar o direito de guarda do outro pai.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              O guardião tem o dever de facilitar o contato da criança com o outro pai, não alienar a criança contra o outro pai, e manter o bem-estar emocional e físico da criança. A violação desses deveres pode resultar em modificação da guarda ou em ações judiciais.
            </p>

            {/* Section 7 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Quando a Guarda Pode Ser Modificada
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Tanto a guarda compartilhada quanto a unilateral podem ser modificadas quando há mudanças significativas nas circunstâncias que as determinaram. Exemplos incluem: mudança de residência de um dos pais, alteração significativa na situação financeira, comportamento prejudicial à criança, desejo da criança (quando tem idade suficiente), ou incapacidade de um dos pais de exercer a guarda adequadamente.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              A modificação deve ser solicitada judicialmente e deve ser sempre fundamentada no melhor interesse da criança. O Judiciário analisará todos os fatores relevantes antes de tomar uma decisão que afete a vida da criança.
            </p>

            {/* Section 8 */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              A Importância de Orientação Jurídica Especializada
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Questões de guarda envolvem aspectos legais, emocionais e práticos complexos. Uma orientação jurídica especializada é essencial para garantir que seus direitos sejam protegidos e que o melhor interesse da criança seja sempre considerado. Um advogado experiente em direito de família pode ajudar a negociar acordos de guarda que sejam justos e viáveis, ou representá-lo em processos judiciais quando necessário.
            </p>

            {/* Conclusion */}
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Considerações Finais
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              A guarda de filhos é uma responsabilidade que vai além de questões legais. Envolve o bem-estar emocional, físico e social da criança. Seja na guarda compartilhada ou unilateral, o objetivo principal deve ser sempre garantir que a criança cresça em um ambiente seguro, amoroso e que mantenha relacionamento significativo com ambos os pais. Compreender as diferenças entre os tipos de guarda e contar com orientação jurídica qualificada são passos fundamentais para resolver essas questões de forma justa e equilibrada.
            </p>
          </article>

          {/* CTA */}
          <div className="mt-16 p-8 bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white rounded-lg">
            <h3 className="font-serif text-2xl font-bold mb-3">
              Dúvidas sobre guarda de filhos?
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
                href={`https://wa.me/?text=Confira este artigo: Guarda de Filhos: Compartilhada, Unilateral e suas Diferenças - ${window.location.href}`}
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
                href={`mailto:?subject=Confira este artigo: Guarda de Filhos: Compartilhada, Unilateral e suas Diferenças&body=${window.location.href}`}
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
                Direito de Família
              </span>
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                Pensão Alimentícia: Direitos e Deveres
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Entenda como funciona a pensão alimentícia, quem tem direito e como calcular o valor justo.
              </p>
              <Link href="/blog/pensao-alimenticia" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm">
                Leia Mais →
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
