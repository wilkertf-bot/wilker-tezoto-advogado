import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function BlogPostConsumidor() {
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
            Inteligência Artificial e Direitos do Consumidor: Proteção na Era Digital
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Como a lei protege o consumidor no uso de IA e quais são seus direitos em transações digitais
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
              src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/NvpQS8bUhHRbflYNQ4bI3D-img-1_1770575916000_na1fn_Y29uc3VtaWRvci1ub3Zv.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L052cFFTOGJVaEhSYmZsWU5RNGJJM0QtaW1nLTFfMTc3MDU3NTkxNjAwMF9uYTFmbl9ZMjl1YzNWdGFXUnZjaTF1YjNadi5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=EbpqwQ~Jqmk6A~xKF1Qibtc8gbWxSiMdHftaXNeZrczcPa3f4YFtEY-HatGO3pkL9PSAXYZP4Qx2pkomDGSd9hHcY55pPfq0DkHG78fG-2KPs5i7cB7ceL6RHmMSdZpcvc2NAfb1LqZY~f46K6Yb-oNOc1kNHj~x6tv-iiDRsNC35BYHeHGFCHxf6ksmEJXrOxCbHbN808LviVi5KnBUnMI9WjFZ-wM3alNfUDruNiX8epy0U85IwUoanDwbaW5xKezKt1BgUTTPJXSXRGUYhIn9pdH8tvfkT9C5PnsA6O21nUqoxeYYdvMhgmP21KRAEKBm0oOLDzUk5xQBkxv1Dw__"
              alt="Direito do Consumidor"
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
              A inteligência artificial está transformando o mercado de consumo, desde recomendações personalizadas até análise de crédito automatizada. No entanto, essa revolução tecnológica levanta questões importantes sobre direitos do consumidor, privacidade de dados e transparência. A legislação brasileira está evoluindo para proteger o consumidor neste novo cenário digital, e é fundamental compreender seus direitos.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              A Inteligência Artificial e o Mercado de Consumo
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              A IA é utilizada em diversos contextos de consumo: análise de perfil de crédito, recomendação de produtos, detecção de fraudes, atendimento ao cliente e até precificação dinâmica. Embora essas aplicações tragam benefícios, também criam riscos para o consumidor, especialmente relacionados a discriminação, privacidade de dados e falta de transparência.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Direitos Fundamentais do Consumidor na Era da IA
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O Código de Defesa do Consumidor (CDC) brasileiro garante direitos fundamentais que se aplicam também ao contexto de IA:
            </p>

            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 my-8 rounded-r-lg">
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">Direitos Essenciais</h3>
              <ul className="text-gray-700 leading-relaxed space-y-2">
                <li>• Direito à informação clara e adequada sobre produtos e serviços</li>
                <li>• Direito à proteção contra publicidade enganosa</li>
                <li>• Direito à privacidade e proteção de dados pessoais</li>
                <li>• Direito a não sofrer discriminação</li>
                <li>• Direito à reparação por danos causados</li>
              </ul>
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Transparência e Explicabilidade de Decisões Automatizadas
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Uma das principais preocupações é a "caixa preta" da IA. Quando um algoritmo nega crédito, recusa uma compra ou oferece preço diferenciado, o consumidor tem direito de saber por quê. A Lei Geral de Proteção de Dados (LGPD) e o CDC exigem que decisões automatizadas sejam explicáveis e que o consumidor tenha direito de contestá-las.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Proteção de Dados Pessoais
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              A LGPD estabelece que dados pessoais só podem ser coletados e utilizados com consentimento explícito do consumidor. Empresas não podem usar dados de forma discriminatória ou para fins não autorizados. O consumidor tem direito de acessar, corrigir ou deletar seus dados pessoais.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Discriminação Algorítmica
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Algoritmos podem perpetuar ou amplificar discriminações baseadas em raça, gênero, idade ou origem. O CDC proíbe explicitamente a discriminação do consumidor. Se um consumidor sofrer tratamento discriminatório por decisão automatizada, pode requerer indenização.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Publicidade Enganosa e IA
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Deepfakes, recomendações personalizadas enganosas e preços dinâmicos podem constituir publicidade enganosa. O consumidor tem direito de ser informado quando está sendo exposto a conteúdo gerado por IA e tem direito de contestar práticas enganosas.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Como se Proteger
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Leia os termos de serviço e políticas de privacidade; questione decisões automatizadas; solicite explicações sobre como seus dados são usados; denuncie práticas discriminatórias aos órgãos competentes; e procure orientação jurídica se seus direitos forem violados.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Considerações Finais
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              A tecnologia deve servir ao consumidor, não prejudicá-lo. A legislação brasileira está evoluindo para garantir proteção adequada na era da IA. Conhecer seus direitos é o primeiro passo para se defender contra práticas abusivas e garantir que a inovação tecnológica respeite a dignidade e os direitos fundamentais do consumidor.
            </p>
          </article>

          {/* CTA */}
          <div className="mt-16 p-8 bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white rounded-lg">
            <h3 className="font-serif text-2xl font-bold mb-3">
              Sofreu dano por prática abusiva?
            </h3>
            <p className="text-gray-200 mb-6">
              Agende uma consulta e receba orientação sobre como proteger seus direitos como consumidor.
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
                href={`https://wa.me/?text=Confira este artigo: Inteligência Artificial e Direitos do Consumidor - ${window.location.href}`}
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
                href={`mailto:?subject=Confira este artigo: Inteligência Artificial e Direitos do Consumidor&body=${window.location.href}`}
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

            <article className="card-depth p-6 bg-white">
              <span className="inline-block text-xs font-semibold text-[#5b9bd5] bg-blue-50 px-3 py-1 rounded-full mb-3">
                Direito de Trânsito
              </span>
              <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3">
                Infrações de Trânsito: Como se defender
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Saiba como recorrer de infrações de trânsito e proteger seus direitos como motorista.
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
