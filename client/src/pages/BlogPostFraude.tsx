import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function BlogPostFraude() {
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
            Golpes Digitais e Fraudes Bancárias: Seus Direitos e Proteção
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Entenda a responsabilidade dos bancos, seus direitos como consumidor e como se proteger de fraudes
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
              src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/MhIUQNieXLZY0lFTeF48Jr-img-3_1770574703000_na1fn_ZnJhdWRlLWRpZ2l0YWwtYXJ0aWNsZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L01oSVVRTmllWExaWTBsRlRlRjQ4SnItaW1nLTNfMTc3MDU3NDcwMzAwMF9uYTFmbl9abkpoZFdSbExXUnBaMmwwWVd3dFlYSjBhV05zWlEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=C4Ro-4GtaAn2uJ-jFRPAyheo9JRj8RT2oeiA5biTIV-vyQceSxv~3DYnLLuY~Qs9dXP1RGTUkfuF5LX04vP3W88LsDUbJUdyamUQNEhjnAO4UXXrD-KYNlUB928nEsHYmIWyTOCxyVa7uGD~E8ws75VmKeWYHLTihxkUWoKwmNZIIokCEwmG0XFPWQ3WeFoZVCnknbvA4YCxrRAbB7quFsQJdMz4ghsTi1mhFFpN5GvkOCpPXhc55Dlur4jzsPRn1eP6VoxkPSDrl9wEYZrID6IDtKWPivCW8NNy~rBXz8HgsyTuZ77Kutdis3Kt9~grdacIFThGTXlQzsbNiTpAKQ__"
              alt="Fraude Digital"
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
              Golpes digitais e fraudes bancárias representam uma ameaça crescente aos consumidores brasileiros. Cartões clonados, PIX fraudulento, empréstimos não contratados e roubo de dados são realidades que afetam milhões de pessoas. Compreender seus direitos e a responsabilidade dos bancos é fundamental para se proteger e recuperar prejuízos.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Responsabilidade dos Bancos em Fraudes
            </h2>
            <p className="text-justify">
              A legislação brasileira estabelece que os bancos são responsáveis pela segurança das transações e pela proteção dos dados de seus clientes. Quando ocorre uma fraude, o banco tem a obrigação de demonstrar que a transação foi autorizada legitimamente pelo cliente.
            </p>
            <p className="text-justify">
              Se você não reconhece uma transação, o banco deve investigar e, na maioria dos casos, reembolsar o valor fraudulento. A responsabilidade do banco é presumida, e cabe a ele provar que você autorizou a operação.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              PIX Fraudulento: Seus Direitos
            </h2>
            <p className="text-justify">
              O PIX revolucionou as transferências bancárias, mas também criou novas oportunidades para fraudes. Golpes comuns incluem: transferências por engano, PIX clonado e transferências após roubo de dados.
            </p>
            <p className="text-justify">
              <strong>Transferência por Engano:</strong> Se você transferiu para a pessoa errada, tem direito a solicitar a devolução. O banco deve tentar localizar o destinatário e recuperar o valor.
            </p>
            <p className="text-justify">
              <strong>PIX Fraudulento:</strong> Se sua chave PIX foi clonada ou você foi vítima de golpe, o banco é responsável por investigar e reembolsar o valor, desde que você tenha agido com diligência.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Cartão Clonado: Como Agir
            </h2>
            <p className="text-justify">
              Cartão clonado é um crime que afeta milhares de consumidores. Se você identifica transações não autorizadas em seu cartão, deve:
            </p>
            <p className="text-justify">
              1. Comunicar imediatamente ao banco para bloqueio do cartão<br/>
              2. Solicitar extrato detalhado de todas as transações<br/>
              3. Registrar boletim de ocorrência na polícia<br/>
              4. Exigir reembolso das transações fraudulentas<br/>
              5. Buscar indenização por danos morais, se aplicável
            </p>
            <p className="text-justify">
              O banco é responsável por reembolsar as transações fraudulentas. Você não deve pagar por compras que não fez.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Empréstimos Não Contratados
            </h2>
            <p className="text-justify">
              Um dos golpes mais prejudiciais é quando criminosos contratam empréstimos em seu nome. Isso afeta seu histórico de crédito e pode resultar em cobranças indevidas.
            </p>
            <p className="text-justify">
              Se você descobrir um empréstimo que não contratou, deve imediatamente: comunicar ao banco, registrar boletim de ocorrência, solicitar cancelamento do contrato fraudulento e exigir reparação por danos morais.
            </p>
            <p className="text-justify">
              O banco é responsável por verificar a identidade do solicitante. Se falhar nessa verificação, é responsável pelo prejuízo causado.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Proteção de Dados e Segurança
            </h2>
            <p className="text-justify">
              Para se proteger de fraudes, adote práticas de segurança:
            </p>
            <p className="text-justify">
              - Nunca compartilhe senhas, códigos ou dados pessoais<br/>
              - Desconfie de mensagens suspeitas de bancos ou empresas<br/>
              - Use redes seguras (não WiFi público) para operações bancárias<br/>
              - Atualize regularmente antivírus e sistemas<br/>
              - Monitore regularmente seu extrato bancário
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Indenização por Danos Morais
            </h2>
            <p className="text-justify">
              Além do reembolso do valor fraudulento, você tem direito a indenização por danos morais. Ser vítima de fraude causa sofrimento, constrangimento e abalo emocional que devem ser compensados.
            </p>
            <p className="text-justify">
              O valor da indenização varia conforme a gravidade, mas os tribunais têm reconhecido valores significativos para vítimas de fraude bancária.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              O Que Fazer se for Vítima
            </h2>
            <p className="text-justify">
              1. Comunique imediatamente ao banco<br/>
              2. Solicite bloqueio de contas e cartões<br/>
              3. Registre boletim de ocorrência na polícia<br/>
              4. Reúna documentação de todas as transações fraudulentas<br/>
              5. Procure um advogado especializado em direito do consumidor<br/>
              6. Exija reembolso e indenização por danos morais
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mt-12 mb-6">
              Considerações Finais
            </h2>
            <p className="text-justify">
              Você não está desamparado diante de fraudes bancárias. A legislação de proteção ao consumidor oferece mecanismos robustos para recuperação de prejuízos e compensação por danos. O importante é agir rapidamente, documentar tudo e buscar orientação jurídica adequada.
            </p>
            <p className="text-justify">
              Seus direitos como consumidor devem ser respeitados. Não aceite negativas injustificadas dos bancos. Você tem direito à segurança, à reparação e à indenização.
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
                Ajude outros a se proteger de fraudes digitais
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href={`https://wa.me/?text=Confira este artigo: Golpes Digitais e Fraudes Bancárias - ${window.location.href}`}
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
                href={`mailto:?subject=Confira este artigo: Golpes Digitais e Fraudes Bancárias&body=${window.location.href}`}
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
            <Link href="/blog/superendividamento">
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-2">
                    Superendividamento e Proteção do Consumidor
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Entenda seus direitos em situações de endividamento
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
            Vítima de Fraude Bancária?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Procure orientação jurídica especializada para recuperar seus direitos e obter indenização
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
