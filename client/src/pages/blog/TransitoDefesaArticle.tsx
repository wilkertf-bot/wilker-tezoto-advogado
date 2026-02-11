import { Link } from 'wouter';
import { Mail, Instagram, MessageCircle, ArrowRight, AlertCircle, CheckCircle, Scale } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';

export default function TransitoDefesaArticle() {
  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: 'Infrações de Trânsito: Como se Defender' }
      ]} />

      {/* Header */}
      <header className="bg-[#1a2847] text-white py-8">
        <div className="container">
          <Link href="/blog" className="flex items-center gap-2 text-[#5b9bd5] hover:text-white transition-colors mb-6">
            <ArrowRight size={20} className="rotate-180" />
            Voltar ao Blog
          </Link>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Infrações de Trânsito: Como se Defender
          </h1>
          <p className="text-gray-300 text-lg">
            Conheça seus direitos como motorista e saiba como recorrer adequadamente de infrações de trânsito
          </p>
          <p className="text-gray-400 mt-4">8 de Fevereiro de 2026</p>
        </div>
      </header>

      {/* Featured Image */}
      <div className="w-full h-96 bg-gray-200 overflow-hidden">
        <img
          src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/37A5JEd9JzqqqEIcufAMDy-img-2_1770566531000_na1fn_dHJhbnNpdG8tYXJ0aWNsZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80"
          alt="Infrações de Trânsito"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <article className="container py-12">
        <div className="max-w-3xl mx-auto">
          {/* Introduction */}
          <section className="mb-12">
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              Receber uma multa de trânsito é uma situação comum que afeta milhões de motoristas no Brasil. Porém, nem toda infração é justa ou está corretamente fundamentada. A legislação brasileira oferece diversos mecanismos para que o motorista possa se defender e contestar infrações que considere indevidas. Este artigo apresenta um guia completo sobre seus direitos e os procedimentos legais disponíveis para recorrer de infrações de trânsito.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed text-justify">
              Conhecer seus direitos é fundamental para proteger seu patrimônio e evitar prejuízos desnecessários. Muitas infrações são passíveis de contestação, e uma defesa bem fundamentada pode resultar na anulação da multa e na preservação de seus pontos na carteira de habilitação.
            </p>
          </section>

          {/* Alert Box */}
          <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 mb-12 rounded">
            <div className="flex gap-4">
              <AlertCircle className="text-[#5b9bd5] flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-[#1a2847] mb-2">Informação Importante</h3>
                <p className="text-gray-700 text-justify">
                  Você tem direito a contestar qualquer infração de trânsito dentro do prazo legal. A simples apresentação de uma defesa não implica em custos adicionais, e muitas infrações são anuladas por vício processual ou falta de fundamentação adequada.
                </p>
              </div>
            </div>
          </div>

          {/* Section 1 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">1. Tipos de Infrações de Trânsito</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              As infrações de trânsito são classificadas em três categorias conforme a gravidade, cada uma com penalidades distintas:
            </p>
            
            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-3 flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-600" />
                  Infrações Leves
                </h3>
                <p className="text-gray-700 text-justify">
                  Multa de R$ 293,47 e 3 pontos na carteira. Exemplos: estacionar em local proibido, usar o celular enquanto dirige (em alguns casos), não usar cinto de segurança.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-3 flex items-center gap-2">
                  <AlertCircle size={20} className="text-yellow-600" />
                  Infrações Médias
                </h3>
                <p className="text-gray-700 text-justify">
                  Multa de R$ 586,94 e 4 pontos na carteira. Exemplos: excesso de velocidade até 20 km/h acima do permitido, não respeitar a sinalização, dirigir com documentação vencida.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-[#1a2847] mb-3 flex items-center gap-2">
                  <Scale size={20} className="text-red-600" />
                  Infrações Graves
                </h3>
                <p className="text-gray-700 text-justify">
                  Multa de R$ 880,41 e 5 a 7 pontos na carteira. Exemplos: excesso de velocidade superior a 20 km/h, dirigir sob influência de álcool, não parar na placa de parada obrigatória, dirigir sem habilitação.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">2. Prazos para Contestar uma Infração</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              O prazo é essencial para a contestação. A legislação estabelece prazos específicos que devem ser rigorosamente observados:
            </p>
            
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-[#5b9bd5] mb-6">
              <h3 className="font-bold text-[#1a2847] mb-4">Prazos Legais</h3>
              <ul className="space-y-3 text-gray-700 text-justify">
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">30 dias:</span>
                  <span>Contados a partir da data da infração, para apresentar defesa prévia junto ao órgão de trânsito competente.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">60 dias:</span>
                  <span>Se a defesa prévia for indeferida, você tem 60 dias para recorrer administrativamente à JARI (Junta Administrativa de Recursos de Infrações).</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#5b9bd5] flex-shrink-0">Judicial:</span>
                  <span>Após esgotadas as instâncias administrativas, é possível recorrer ao Poder Judiciário dentro do prazo de prescrição (5 anos).</span>
                </li>
              </ul>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed text-justify">
              Perder o prazo de 30 dias implica na perda do direito de contestação administrativa, restando apenas a via judicial. Por isso, é fundamental agir rapidamente após receber a notificação.
            </p>
          </section>

          {/* Section 3 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">3. Motivos Válidos para Contestar uma Infração</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              Nem toda contestação é procedente, mas existem diversos motivos legítimos que podem levar à anulação de uma infração:
            </p>
            
            <div className="space-y-4">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-[#1a2847] mb-2">Vício Processual</h3>
                <p className="text-gray-700 text-justify">
                  Quando a infração foi lavrada sem observância dos procedimentos legais, como falta de identificação do agente autuador, dados incorretos do veículo ou falta de assinatura do proprietário na notificação.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-[#1a2847] mb-2">Equipamento Descalibrado</h3>
                <p className="text-gray-700 text-justify">
                  Se a infração foi baseada em medição de velocidade ou outro equipamento, é possível contestar se o equipamento não estava devidamente calibrado e certificado. Solicite os certificados de calibração.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-[#1a2847] mb-2">Sinalização Inadequada</h3>
                <p className="text-gray-700 text-justify">
                  Infrações por excesso de velocidade ou desrespeito a sinalização podem ser contestadas se as placas estiverem danificadas, mal posicionadas ou não estiverem visíveis adequadamente.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-[#1a2847] mb-2">Erro na Identificação do Veículo</h3>
                <p className="text-gray-700 text-justify">
                  Se os dados do veículo na multa estão incorretos (placa, marca, cor), você pode contestar. Isso pode indicar que a infração foi lavrada para outro veículo.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-[#1a2847] mb-2">Circunstâncias Atenuantes</h3>
                <p className="text-gray-700 text-justify">
                  Situações de emergência, como dirigir para levar alguém ao hospital, podem ser alegadas como atenuantes. Embora não anulem a infração, podem resultar em redução da multa.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-[#1a2847] mb-2">Câmera de Trânsito Defeituosa</h3>
                <p className="text-gray-700 text-justify">
                  Se a infração foi registrada por câmera, você pode solicitar a imagem e contestar se a qualidade for inadequada ou se não permitir identificação clara da infração.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">4. Passo a Passo para Contestar uma Infração</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              Siga este procedimento para contestar adequadamente:
            </p>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#5b9bd5] text-white rounded-full flex items-center justify-center font-bold">1</div>
                <div>
                  <h3 className="font-bold text-[#1a2847] mb-2">Reúna Documentação</h3>
                  <p className="text-gray-700 text-justify">
                    Organize a notificação de infração, documentos do veículo, fotos do local (se possível), e qualquer evidência que comprove sua defesa.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#5b9bd5] text-white rounded-full flex items-center justify-center font-bold">2</div>
                <div>
                  <h3 className="font-bold text-[#1a2847] mb-2">Prepare a Defesa Prévia</h3>
                  <p className="text-gray-700 text-justify">
                    Redija uma carta clara e objetiva explicando os motivos pelos quais a infração é indevida. Seja específico e cite a legislação aplicável.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#5b9bd5] text-white rounded-full flex items-center justify-center font-bold">3</div>
                <div>
                  <h3 className="font-bold text-[#1a2847] mb-2">Protocole no Órgão de Trânsito</h3>
                  <p className="text-gray-700 text-justify">
                    Entregue a defesa prévia no órgão de trânsito competente dentro do prazo de 30 dias. Solicite comprovante de protocolo.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#5b9bd5] text-white rounded-full flex items-center justify-center font-bold">4</div>
                <div>
                  <h3 className="font-bold text-[#1a2847] mb-2">Acompanhe o Processo</h3>
                  <p className="text-gray-700 text-justify">
                    Consulte regularmente o status da sua defesa junto ao órgão de trânsito. Muitos estados oferecem consulta online.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#5b9bd5] text-white rounded-full flex items-center justify-center font-bold">5</div>
                <div>
                  <h3 className="font-bold text-[#1a2847] mb-2">Recorra à JARI se Necessário</h3>
                  <p className="text-gray-700 text-justify">
                    Se a defesa prévia for indeferida, você tem 60 dias para recorrer à Junta Administrativa de Recursos de Infrações do seu estado.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#5b9bd5] text-white rounded-full flex items-center justify-center font-bold">6</div>
                <div>
                  <h3 className="font-bold text-[#1a2847] mb-2">Considere a Via Judicial</h3>
                  <p className="text-gray-700 text-justify">
                    Se todos os recursos administrativos forem esgotados, consulte um advogado para avaliar a possibilidade de ação judicial.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">5. Dicas Importantes para sua Defesa</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              Algumas estratégias podem aumentar suas chances de sucesso:
            </p>
            
            <ul className="space-y-4">
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Seja específico:</strong> Não faça argumentações genéricas. Cite artigos da Lei de Trânsito e resoluções específicas.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Apresente provas:</strong> Fotos, vídeos, testemunhas e documentos que comprovem sua versão dos fatos.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Mantenha cópias:</strong> Guarde cópias de todos os documentos protocolados e comprovantes de entrega.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Não pague antes de contestar:</strong> Pagar a multa pode prejudicar sua defesa. Aguarde a resposta da contestação.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700 text-justify">
                  <strong>Procure um advogado:</strong> Para infrações graves ou quando tiver dúvidas, a orientação profissional é fundamental.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">6. Consequências de Não Contestar</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              Se você não contestar a infração dentro do prazo, as consequências podem ser significativas:
            </p>
            
            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
              <ul className="space-y-3 text-gray-700 text-justify">
                <li className="flex gap-3">
                  <span className="font-bold text-red-600 flex-shrink-0">•</span>
                  <span>A multa se torna definitiva e não pode mais ser contestada administrativamente.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-red-600 flex-shrink-0">•</span>
                  <span>Os pontos são computados em sua carteira de habilitação.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-red-600 flex-shrink-0">•</span>
                  <span>A multa pode ser inscrita em dívida ativa e cobrada judicialmente.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-red-600 flex-shrink-0">•</span>
                  <span>Acúmulo de pontos pode resultar na suspensão de sua habilitação.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-red-600 flex-shrink-0">•</span>
                  <span>Seu nome pode ser inscrito em órgãos de proteção ao crédito.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Section 7 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-6">7. Quando Buscar Ajuda Profissional</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify mb-6">
              Existem situações em que a orientação de um advogado especializado em direito de trânsito é essencial:
            </p>
            
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-[#5b9bd5]">
                <p className="text-gray-700 text-justify">
                  <strong>Infrações graves:</strong> Quando a infração envolve risco de suspensão da habilitação ou prisão (dirigir sem habilitação, dirigir sob influência de álcool).
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-[#5b9bd5]">
                <p className="text-gray-700 text-justify">
                  <strong>Múltiplas infrações:</strong> Quando você acumula várias multas e corre risco de perder a habilitação.
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-[#5b9bd5]">
                <p className="text-gray-700 text-justify">
                  <strong>Acidentes envolvidos:</strong> Se a infração está relacionada a um acidente de trânsito com danos ou lesões.
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-[#5b9bd5]">
                <p className="text-gray-700 text-justify">
                  <strong>Questões técnicas complexas:</strong> Quando a defesa envolve análise de equipamentos, perícias ou questões jurídicas complexas.
                </p>
              </div>
            </div>
          </section>

          {/* CTA Box */}
          <div className="bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white p-8 rounded-lg mb-12">
            <h3 className="font-serif text-2xl font-bold mb-4">Precisa de Orientação Profissional?</h3>
            <p className="mb-6 text-justify">
              Se você recebeu uma infração de trânsito e não sabe como proceder, nossa equipe está pronta para ajudá-lo. Oferecemos análise completa de sua situação e orientação estratégica para defender seus direitos.
            </p>
            <Link href="/contato" className="inline-block bg-[#5b9bd5] hover:bg-[#3d7ab8] text-white font-bold py-3 px-6 rounded transition-colors">
              Agende uma Consulta
            </Link>
          </div>

          {/* Related Articles */}
          <section className="border-t pt-12">
            <h3 className="font-serif text-2xl font-bold text-[#1a2847] mb-8">Artigos Relacionados</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/blog/multas-transito" className="group">
                <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-[#1a2847] mb-2 group-hover:text-[#5b9bd5] transition-colors">
                    Multas de Trânsito: Como Recorrer e Proteger Seus Direitos
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Conheça os procedimentos legais para contestar multas de trânsito e proteger seus direitos como motorista.
                  </p>
                </div>
              </Link>
              <Link href="/blog/direitos-consumidor" className="group">
                <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-[#1a2847] mb-2 group-hover:text-[#5b9bd5] transition-colors">
                    Direitos do Consumidor: O que você precisa saber
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Conheça seus direitos fundamentais como consumidor e saiba como se proteger contra práticas abusivas.
                  </p>
                </div>
              </Link>
            </div>
          </section>

          {/* Share Buttons */}
          <section className="border-t mt-12 pt-8">
            <h3 className="font-bold text-[#1a2847] mb-4">Compartilhe este artigo</h3>
            <div className="flex gap-4 flex-wrap">
              <a
                href="https://wa.me/?text=Confira este artigo sobre Infrações de Trânsito: Como se Defender - https://wilker-tezoto-advogado.manus.space/blog/transito-defesa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a
                href="https://instagram.com/share?url=https://wilkertezoto.com/blog/transito-defesa&quote=Confira este artigo sobre Infrações de Trânsito: Como se Defender"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded transition-colors"
              >
                <Instagram size={18} />
                Instagram
              </a>
              <a
                href="mailto:?subject=Infrações de Trânsito: Como se Defender&body=Confira este artigo sobre Infrações de Trânsito: Como se Defender - https://wilker-tezoto-advogado.manus.space/blog/transito-defesa"
                className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded transition-colors"
              >
                <Mail size={18} />
                Email
              </a>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
