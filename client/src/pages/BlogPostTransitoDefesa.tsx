import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function BlogPostTransitoDefesa() {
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
            Infrações de Trânsito: Como se Defender
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Conheça seus direitos como motorista e saiba como recorrer adequadamente de infrações de trânsito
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
              src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/NvpQS8bUhHRbflYNQ4bI3D-img-3_1770575907000_na1fn_dHJhbnNpdG8tYXJ0aWNsZS5wbmc__?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L052cFFTOGJVaEhSYmZsWU5RNGJJM0QtaW1nLTNfMTc3MDU3NTkwNzAwMF9uYTFmbl9kR1Z1YzJGdkxXNXZkbTgucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=GfvxAJRLkL2OMRhWxQONTpM3YWKLjSVIVXzPVJCvjlBJZWqyNvKSBwFKuJuHF2Qfz9Eo1TjvvHZRYvU3s4yyWMxQvBHfWqCnXpnEEGAEGKqJRxNpLaVVVpWZEI6RCFIvJRaXZf3K1ywH-Yfn2qKMKvLKvDVSXvPKpVCdQNDHqFjZKKN0KaXJVZfVUKqNKGhJQQNVNZKxJhcMFqQqWMRdKQ~tVgGMYh9uDXEH0_5j5xJhVJCJvHqQJcLdDjUEjqjG0I7mPCYpjCGYQXfQZLQRdPVWVmYzVQrKb3hA~GKdUJzRGdVR0AqKKqNZqXhKqLdQRwqLj8aMEQrUQ__"
              alt="Infrações de Trânsito"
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
              Receber uma multa de trânsito pode ser frustrante, especialmente quando você acredita que foi cometida uma injustiça. No entanto, o ordenamento jurídico brasileiro oferece mecanismos legais para que motoristas se defendam adequadamente. Conhecer seus direitos e saber como recorrer de infrações é essencial para proteger seu patrimônio e sua reputação como condutor.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Entendendo as Infrações de Trânsito
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              As infrações de trânsito são violações das normas de circulação estabelecidas pelo Código de Trânsito Brasileiro. Elas variam em gravidade, desde infrações leves até gravíssimas, cada uma com suas próprias penalidades. É fundamental compreender a classificação das infrações para saber como se defender adequadamente.
            </p>

            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Classificação das Infrações</h3>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• <strong>Leve:</strong> Multa de R$ 130,16 e 3 pontos na CNH</li>
                <li>• <strong>Média:</strong> Multa de R$ 195,23 e 4 pontos na CNH</li>
                <li>• <strong>Grave:</strong> Multa de R$ 293,47 e 5 pontos na CNH</li>
                <li>• <strong>Gravíssima:</strong> Multa de R$ 586,94 e 7 pontos na CNH</li>
              </ul>
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Seus Direitos como Motorista
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Todo motorista tem direitos fundamentais quando recebe uma multa de trânsito. Você tem o direito de:
            </p>
            <ul className="text-gray-700 leading-relaxed space-y-2 mb-6">
              <li>• Ser informado sobre a infração de forma clara e precisa</li>
              <li>• Receber a notificação da infração dentro de 30 dias</li>
              <li>• Apresentar defesa prévia antes de pagar a multa</li>
              <li>• Recorrer administrativamente da multa</li>
              <li>• Recorrer judicialmente se necessário</li>
              <li>• Ter acesso aos autos do processo</li>
              <li>• Ser representado por advogado em recursos judiciais</li>
            </ul>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Etapas para Recorrer de uma Infração
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Existem três etapas principais para recorrer de uma infração de trânsito:
            </p>

            <h3 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              1. Defesa Prévia
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              A defesa prévia deve ser apresentada no prazo de 30 dias a contar da notificação da infração. Ela é dirigida ao órgão autuador (polícia militar, polícia civil ou órgão de trânsito) e deve conter argumentos claros sobre por que a infração não foi cometida ou foi cometida de forma diferente do alegado. A defesa prévia é gratuita e pode ser feita pelo próprio motorista ou com auxílio de um advogado.
            </p>

            <h3 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              2. Recurso Administrativo
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Se a defesa prévia for rejeitada, você pode apresentar um recurso administrativo à Junta Administrativa de Recursos de Infrações (JARI) ou órgão equivalente. Este recurso também deve ser apresentado dentro de 30 dias e deve conter argumentos jurídicos e técnicos bem fundamentados. A JARI é composta por representantes do órgão de trânsito, polícia e sociedade civil, oferecendo uma análise mais imparcial da infração.
            </p>

            <h3 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              3. Recurso Judicial
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Se o recurso administrativo for indeferido, você pode recorrer judicialmente através de uma ação judicial. Nesta etapa, é altamente recomendável contar com um advogado especializado em direito de trânsito. O recurso judicial oferece a oportunidade de apresentar provas mais robustas, como vídeos, fotos, testemunhas e laudos técnicos.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Motivos Comuns para Recorrer
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Existem várias razões válidas para recorrer de uma infração:
            </p>

            <div className="bg-green-50 border-l-4 border-green-400 p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Razões para Recorrer</h3>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• Erro de identificação do veículo ou condutor</li>
                <li>• Sinalização inadequada ou inexistente</li>
                <li>• Equipamento de fiscalização descalibrado</li>
                <li>• Condições climáticas ou de visibilidade adversas</li>
                <li>• Erro material no auto de infração</li>
                <li>• Violação de direitos processuais</li>
                <li>• Fatos que comprovam a inocência do motorista</li>
              </ul>
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Documentos Importantes para sua Defesa
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Para fortalecer sua defesa, reúna os seguintes documentos:
            </p>
            <ul className="text-gray-700 leading-relaxed space-y-2 mb-6">
              <li>• Cópia do auto de infração</li>
              <li>• Documentação do veículo (CRLV, seguro)</li>
              <li>• Comprovante de manutenção do veículo</li>
              <li>• Fotos do local da infração</li>
              <li>• Vídeos ou registros de câmeras</li>
              <li>• Testemunhas que presenciaram o fato</li>
              <li>• Laudos técnicos sobre equipamentos de fiscalização</li>
              <li>• Histórico de infrações anteriores (se houver)</li>
            </ul>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Infrações Que Podem Resultar em Cassação da CNH
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Algumas infrações gravíssimas podem resultar na cassação (cancelamento) da Carteira Nacional de Habilitação. Estas incluem dirigir sob influência de álcool ou drogas, participar de corridas ilegais, e outras violações graves. Nestes casos, recorrer é ainda mais importante, pois a perda da CNH pode impactar significativamente sua vida profissional e pessoal.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Dicas Práticas para sua Defesa
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Siga estas dicas para fortalecer sua defesa:
            </p>
            <ul className="text-gray-700 leading-relaxed space-y-2 mb-6">
              <li>• Não confesse a infração; mantenha-se calmo e educado com o agente</li>
              <li>• Solicite cópia do auto de infração no local</li>
              <li>• Tire fotos do local, sinalização e condições da via</li>
              <li>• Anote nomes e contatos de possíveis testemunhas</li>
              <li>• Procure um advogado especializado em trânsito</li>
              <li>• Apresente sua defesa dentro dos prazos legais</li>
              <li>• Mantenha cópias de toda correspondência</li>
              <li>• Não deixe prescrever seus direitos de defesa</li>
            </ul>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              A Importância de Orientação Jurídica Especializada
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Um advogado especializado em direito de trânsito pode fazer toda a diferença na sua defesa. Ele conhece os procedimentos legais, as jurisprudências relevantes e sabe como apresentar argumentos convincentes. Além disso, um profissional experiente pode identificar vícios processuais e erros técnicos que podem levar à anulação da infração.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Considerações Finais
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Receber uma multa de trânsito não significa que você perdeu seus direitos. O sistema jurídico brasileiro oferece mecanismos robustos para que motoristas se defendam adequadamente. Conhecer seus direitos, reunir provas e contar com orientação jurídica especializada são passos essenciais para proteger seus interesses e garantir que justiça seja feita.
            </p>
          </article>

          {/* CTA */}
          <div className="mt-16 p-8 bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white rounded-lg">
            <h3 className="font-serif text-2xl font-bold mb-3">
              Recebeu uma multa injusta?
            </h3>
            <p className="text-gray-200 mb-6">
              Agende uma consulta com nosso especialista em Direito de Trânsito e receba orientação sobre como se defender adequadamente.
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
                Ajude outros motoristas a conhecer seus direitos
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href={`https://wa.me/?text=Confira este artigo: Infrações de Trânsito: Como se Defender - ${window.location.href}`}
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
                href={`mailto:?subject=Confira este artigo: Infrações de Trânsito: Como se Defender&body=${window.location.href}`}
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
            <Link href="/blog/direitos-consumidor" className="block">
              <article className="card-depth p-6 bg-white hover:shadow-lg transition-shadow cursor-pointer h-full">
                <span className="inline-block text-xs font-semibold text-[#5b9bd5] bg-blue-50 px-3 py-1 rounded-full mb-3">
                  Direito do Consumidor
                </span>
                <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                  Direitos do Consumidor: O que você precisa saber
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Conheça seus direitos como consumidor e como se proteger contra práticas abusivas.
                </p>
                <span className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm">
                  Leia Mais →
                </span>
              </article>
            </Link>

            <Link href="/blog/divorcio" className="block">
              <article className="card-depth p-6 bg-white hover:shadow-lg transition-shadow cursor-pointer h-full">
                <span className="inline-block text-xs font-semibold text-[#5b9bd5] bg-blue-50 px-3 py-1 rounded-full mb-3">
                  Direito de Família
                </span>
                <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                  Divórcio: Tudo o que você precisa saber
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Guia completo sobre divórcio consensual e litigioso, partilha de bens e direitos dos filhos.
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
