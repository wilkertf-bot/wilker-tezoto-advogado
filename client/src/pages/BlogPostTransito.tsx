import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function BlogPostTransito() {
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
            Direito de Trânsito
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Multas de Trânsito: Como Recorrer e Proteger Seus Direitos
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Guia completo sobre infrações de trânsito, direitos do motorista e estratégias para contestar multas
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
              src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/37A5JEd9JzqqqEIcufAMDy-img-2_1770566531000_na1fn_dHJhbnNpdG8tYXJ0aWNsZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94LzM3QTVKRWQ5SnpxcXFFSWN1ZkFNRHktaW1nLTJfMTc3MDU2NjUzMTAwMF9uYTFmbl9kSEpoYm5OcGRHOHRZWEowYVdOc1pRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=r5RYGOPa1KKeAJ5fZE5-ptsbGsRdM~kPP9v6bInq72F6MqujT3MaThh7uYeN51ewnq2nrtNegF07beaqKvwsKNNBDpvriP8x3rn4ZqjopAWzSW4DKGN3E1OkZJxtF~xVFwaA9pzhQuSrToc93IOgCtEB-qMXr68aHGhdJUpqUvfSzNaPzo~ebjtUV03oxc55G87V~WGDw2trQnkOHcZogH3gV8Ok3UxMjhldFLHYqOIEtb8YO39l~eoED5SCu62LL1n5pi4GCql~D6ZpdqxB7b1guQl5d1yAnAJ0YcPTzm28ryj8AduoMPCMqBSlQgJz5GKEJnK4i7VlTWjDnzrTtw__"
              alt="Direito de Trânsito"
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
              Receber uma multa de trânsito é uma situação que afeta muitos motoristas. No entanto, nem todas as multas são justas ou legalmente válidas. Compreender seus direitos e conhecer os procedimentos para contestar infrações é fundamental para proteger seu patrimônio e sua carteira de motorista. Este guia apresenta informações essenciais sobre multas de trânsito e como se defender.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Entendendo as Infrações de Trânsito
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              As infrações de trânsito são classificadas em leve, média, grave e gravíssima, de acordo com o Código de Trânsito Brasileiro (CTB). Cada classificação implica em multas de valores diferentes, pontuação na carteira de motorista e, em casos graves, possibilidade de suspensão do direito de dirigir. É importante conhecer a classificação da infração que você recebeu para avaliar a melhor estratégia de defesa.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Direitos do Motorista Infrator
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Todo motorista tem direito de ser informado sobre a infração de forma clara e precisa. A notificação deve conter: identificação do veículo, local e data da infração, descrição detalhada do que foi violado, valor da multa e prazos para recurso. Além disso, o motorista tem direito de conhecer as provas que fundamentam a infração e de apresentar sua defesa.
            </p>

            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Direitos Fundamentais</h3>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• Direito de ser notificado adequadamente</li>
                <li>• Direito de conhecer as provas</li>
                <li>• Direito de apresentar defesa escrita</li>
                <li>• Direito de requerer perícia técnica</li>
                <li>• Direito de recorrer administrativamente</li>
                <li>• Direito de recorrer judicialmente</li>
              </ul>
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Motivos Válidos para Contestar uma Multa
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Existem várias razões legítimas para contestar uma multa: erro na identificação do veículo, falta de sinalização adequada, defeito no equipamento de fiscalização (radar, câmera), erro do agente na interpretação da lei, ou circunstâncias que justificavam a ação (emergência médica, fuga de criminoso, etc.). Cada caso deve ser analisado individualmente para determinar a melhor estratégia.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Processo de Recurso Administrativo
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              O primeiro passo é apresentar defesa administrativa junto ao órgão que lavrou a infração. Você tem 30 dias para apresentar sua defesa escrita, acompanhada de documentos que comprovem seus argumentos. Se a defesa for negada, você pode recorrer a instâncias administrativas superiores. Este processo é gratuito e pode resultar na anulação da multa.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Recurso Judicial
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Se os recursos administrativos forem esgotados ou negados, você pode buscar proteção judicial. Um advogado especializado em direito de trânsito pode avaliar se há fundamentos legais para contestar a multa judicialmente. Muitas multas são anuladas em juízo por vícios processuais ou falta de fundamentação legal adequada.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Defesa Técnica e Perícia
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Em casos envolvendo equipamentos de fiscalização (radares, câmeras), você pode requerer perícia técnica para verificar se o equipamento estava devidamente calibrado e funcionando corretamente. Muitas multas são anuladas porque os equipamentos não estavam em conformidade com as normas técnicas exigidas.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Suspensão da Carteira de Motorista
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Em casos de infrações gravíssimas ou acúmulo de pontos, o motorista pode ter sua carteira suspensa. Se você recebeu notificação de suspensão, é fundamental buscar orientação jurídica imediatamente. Existem procedimentos para contestar a suspensão e proteger seu direito de dirigir.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Como se Preparar para Contestar uma Multa
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Reúna toda documentação relacionada à infração: fotos do local, comprovantes de manutenção do veículo, testemunhas, registros de câmeras de segurança. Documente qualquer circunstância que possa justificar sua ação. Consulte um advogado especializado para avaliar a viabilidade de sua defesa e escolher a estratégia mais adequada.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Considerações Finais
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Nem toda multa de trânsito é justa ou legalmente válida. Conhecer seus direitos e contar com orientação jurídica especializada pode fazer toda a diferença na proteção de seu patrimônio e de sua carteira de motorista. Se você recebeu uma multa que acredita ser injusta, não hesite em buscar ajuda profissional para contestá-la.
            </p>
          </article>

          {/* CTA */}
          <div className="mt-16 p-8 bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white rounded-lg">
            <h3 className="font-serif text-2xl font-bold mb-3">
              Recebeu uma multa de trânsito?
            </h3>
            <p className="text-gray-200 mb-6">
              Agende uma consulta com nosso especialista em Direito de Trânsito e saiba como contestar sua multa.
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
                href={`https://wa.me/?text=Confira este artigo: Multas de Trânsito: Como Recorrer e Proteger Seus Direitos - ${window.location.href}`}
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
                href={`mailto:?subject=Confira este artigo: Multas de Trânsito: Como Recorrer e Proteger Seus Direitos&body=${window.location.href}`}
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
                Direito de Trânsito
              </span>
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                Direitos do Motorista: O que você precisa saber
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Conheça seus direitos como motorista e como se proteger contra infrações injustas.
              </p>
              <button className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm">
                Leia Mais →
              </button>
            </article>

            <article className="card-depth p-6 bg-white">
              <span className="inline-block text-xs font-semibold text-[#5b9bd5] bg-blue-50 px-3 py-1 rounded-full mb-3">
                Direito do Consumidor
              </span>
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                Proteção do Consumidor em Serviços Automotivos
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Saiba como se proteger ao contratar serviços de manutenção e reparo veicular.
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
