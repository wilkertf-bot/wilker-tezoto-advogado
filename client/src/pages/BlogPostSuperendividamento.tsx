import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function BlogPostSuperendividamento() {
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
            Superendividamento: Repactuação de Dívidas e Proteção Judicial
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Entenda seus direitos quando endividado e como o Judiciário protege consumidores em situação de superendividamento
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
              src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/MhIUQNieXLZY0lFTeF48Jr-img-4_1770574700000_na1fn_c3VwZXJlbmRpdmlkYW1lbnRvLWFydGljbGU.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L01oSVVRTmllWExaWTBsRlRlRjQ4SnItaW1nLTRfMTc3MDU3NDcwMDAwMF9uYTFmbl9jM1Z3WlhKbGJtUnBkbWxrWVcxbGJuUnZMV0Z5ZEdsamJHVS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=fKHDcHudwXwkZGhzut88gGN84llyBWqmFO5hnXB-HOC0zBodyfmRniK7Nt3Ah744roZ2FgRB3Dd3E0vyFiZ0IadIvoE~XwTUpZ5lSdLJDfk0YNH3dU6gerJtvR00-Bmuq9dSrXaTv-4Y0fI~xhVRvwvnVSH4b1hyV5MZpJLEAXx88E1hQNJNYno0PYISNbrN6nvjEN1UxF~bXfn5S7wj7MJyVZkexNsZv0g3YS5I-y4MMiRBblKmYpRX4hlgfkDiTKSAxskUAPGFAG2455qnNku78I8agOEjTocoqdOSnFmX-3bJtn0jwSvxjIAU~Tq5Fz6t4x994ob0EXjAb6RxIg__"
              alt="Superendividamento"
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
              O superendividamento é uma situação de crise financeira que afeta milhões de brasileiros. Quando as dívidas superam a capacidade de pagamento, é fundamental conhecer os direitos e mecanismos legais disponíveis para recuperação financeira e proteção judicial.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              O Que é Superendividamento?
            </h2>
            <p className="text-justify">
              Superendividamento é a situação em que o devedor, pessoa física, não consegue cumprir com suas obrigações de consumo de forma digna. Ocorre quando as dívidas ultrapassam significativamente a renda mensal, impedindo o pagamento de necessidades básicas como alimentação, moradia e saúde.
            </p>
            <p className="text-justify">
              Diferencia-se do simples endividamento porque representa uma impossibilidade estrutural de pagamento, não apenas uma dificuldade temporária.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Direitos do Consumidor Superendividado
            </h2>
            <p className="text-justify">
              A legislação brasileira reconhece e protege consumidores em situação de superendividamento. O Código de Defesa do Consumidor e leis específicas garantem:
            </p>
            <p className="text-justify">
              <strong>Direito à Renegociação:</strong> O devedor pode solicitar ao credor a repactuação de suas dívidas em condições mais acessíveis.
            </p>
            <p className="text-justify">
              <strong>Direito à Informação:</strong> Os credores devem fornecer informações claras sobre taxas, prazos e condições de pagamento.
            </p>
            <p className="text-justify">
              <strong>Direito à Proteção Judicial:</strong> O Judiciário pode intervir para proteger o consumidor e estabelecer planos de pagamento viáveis.
            </p>
            <p className="text-justify">
              <strong>Direito ao Mínimo Existencial:</strong> Mesmo endividado, o consumidor tem direito a manter recursos para sua subsistência e de sua família.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Repactuação de Dívidas
            </h2>
            <p className="text-justify">
              A repactuação é o processo de renegociação das dívidas, buscando condições mais viáveis de pagamento. Pode incluir:
            </p>
            <p className="text-justify">
              - Redução de taxas de juros<br/>
              - Aumento do prazo de pagamento<br/>
              - Redução do valor principal<br/>
              - Parcelamento em condições acessíveis<br/>
              - Suspensão de juros e multas durante período de dificuldade
            </p>
            <p className="text-justify">
              A repactuação pode ser negociada diretamente com credores ou através de mediação judicial. O objetivo é encontrar um equilíbrio que permita ao devedor cumprir suas obrigações sem comprometer sua subsistência.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              O Papel do Judiciário na Proteção do Consumidor
            </h2>
            <p className="text-justify">
              Quando a negociação direta não funciona, o Judiciário pode intervir para proteger o consumidor. Os juízes têm autoridade para:
            </p>
            <p className="text-justify">
              <strong>Estabelecer Planos de Pagamento:</strong> O juiz pode determinar um plano de pagamento que seja viável financeiramente para o devedor.
            </p>
            <p className="text-justify">
              <strong>Limitar Juros e Multas:</strong> O Judiciário pode reduzir ou limitar cobranças abusivas de juros e multas.
            </p>
            <p className="text-justify">
              <strong>Proteger o Mínimo Existencial:</strong> Garante que o devedor mantenha recursos para alimentação, moradia e saúde.
            </p>
            <p className="text-justify">
              <strong>Suspender Ações de Cobrança:</strong> Pode suspender temporariamente ações judiciais enquanto se negocia uma solução.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Medidas Práticas para Sair do Superendividamento
            </h2>
            <p className="text-justify">
              1. <strong>Faça um diagnóstico completo:</strong> Liste todas as dívidas, credores, taxas e prazos<br/>
              2. <strong>Negocie diretamente:</strong> Procure os credores para discutir repactuação<br/>
              3. <strong>Busque mediação:</strong> Órgãos como PROCON podem mediar negociações<br/>
              4. <strong>Procure orientação jurídica:</strong> Um advogado pode proteger seus direitos<br/>
              5. <strong>Considere ação judicial:</strong> Se necessário, busque proteção judicial
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Proteção Contra Práticas Abusivas
            </h2>
            <p className="text-justify">
              Credores não podem utilizar práticas abusivas contra devedores superendividados, como:
            </p>
            <p className="text-justify">
              - Cobranças vexatórias ou constrangedoras<br/>
              - Juros e multas abusivos<br/>
              - Ameaças ou intimidação<br/>
              - Bloqueio de contas bancárias sem autorização judicial<br/>
              - Negativação indevida
            </p>
            <p className="text-justify">
              Se sofrer práticas abusivas, você tem direito a indenização por danos morais e pode denunciar o credor ao PROCON ou ao Ministério Público.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Considerações Finais
            </h2>
            <p className="text-justify">
              Superendividamento não é uma sentença. A legislação brasileira oferece mecanismos robustos de proteção e recuperação. O importante é agir rapidamente, buscar orientação jurídica adequada e conhecer seus direitos.
            </p>
            <p className="text-justify">
              Você não está sozinho nessa situação. Milhões de brasileiros enfrentam dificuldades financeiras, e a lei reconhece isso. Com orientação adequada, é possível renegociar dívidas, proteger seu patrimônio e recuperar sua estabilidade financeira.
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
                Ajude outros a conhecer seus direitos em situação de superendividamento
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href={`https://wa.me/?text=Confira este artigo: Superendividamento e Proteção do Consumidor - ${window.location.href}`}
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
                href={`mailto:?subject=Confira este artigo: Superendividamento e Proteção do Consumidor&body=${window.location.href}`}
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
            <Link href="/blog/consumidor">
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-2">
                    Direitos do Consumidor: O que você precisa saber
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Conheça seus direitos como consumidor e como se proteger
                  </p>
                </div>
              </div>
            </Link>
            <Link href="/blog/fraude">
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-2">
                    Golpes Digitais e Fraudes Bancárias
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Proteja-se de fraudes e conheça seus direitos
                  </p>
                </div>
              </div>
            </Link>
            <Link href="/blog/preventivo">
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-2">
                    Direito Preventivo: A Importância de se Precaver
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Por que antecipar problemas jurídicos é mais eficaz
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
            Superendividado? Procure Ajuda Jurídica
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Temos experiência em renegociação de dívidas e proteção de direitos de consumidores superendividados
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
