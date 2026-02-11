import Breadcrumb from '@/components/Breadcrumb';
import { Link } from 'wouter';
import { ArrowRight, Phone, Mail, Instagram, MessageCircle } from 'lucide-react';

export default function PlanoSaudeArticle() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: 'Plano de Saúde' }
      ]} />
      
      <article className="section-py">
        <div className="container max-w-4xl">
          {/* Hero Section */}
          <div className="mb-12">
            <div className="mb-6">
              <span className="inline-block bg-blue-50 text-[#5b9bd5] px-4 py-2 rounded-full text-sm font-semibold mb-4">
                Direito do Consumidor
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a2847] mb-4">
                Plano de Saúde Não Pode Negar Internação Mesmo Durante a Carência
              </h1>
              <p className="text-gray-600 text-lg">
                Publicado em 9 de Fevereiro de 2026
              </p>
            </div>
            <img 
              src="https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/5NzYrpc0ntNmwVXaM9kdnt-img-1_1770602920000_na1fn_YmxvZy1wbGFuby1zYXVkZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94LzVOellycGMwbnRObXdWWGFNOWtkbnQtaW1nLTFfMTc3MDYwMjkyMDAwMF9uYTFmbl9ZbXh2Wnkxd2JHRnVieTF6WVhWa1pRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=rvbd3kFZjrCoWk3AFR~f43~NXL0tPTXtY0K7gxu70j2wgpcNwMFKfo9kS4J6BAibzOkJcjUb9V-yAGRKinItIVMf8bYI~ggNoT3cNfXdIpv~C7B2~-A2ta~a9yUTr6ggHEJDPOmR-hYSnVOV4d~fmaBWztCV4xBMf6Z~zO9cqQSvTwaJvYi9LkP8SjzNy~2apqdHqZ~eTFopabCfsfdb5EK4Zb-Vxh35sjph~j6EC8XgNSDtN93OJivLlU4KVDwJoyBHPl0kLUNplWpZPOuirMbOpL3eN56kgqMKuXV4bUWBVCvSi4JFR30gfseMFQ~z0UhfeH3nTAopBSK~m2ziiw__"
              alt="Plano de Saúde e Proteção Legal"
              className="w-full h-auto rounded-lg shadow-lg mb-8"
            />
          </div>

          {/* Main Content */}
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-justify leading-relaxed mb-6">
              Receber a notícia de que o plano de saúde negou uma internação é uma das situações mais angustiantes que alguém pode enfrentar, especialmente quando há risco à vida ou à integridade física do paciente. O que muitas pessoas não sabem é que, em casos de urgência ou emergência, o plano de saúde não pode negar o atendimento, ainda que o contrato esteja em período de carência.
            </p>

            <p className="text-justify leading-relaxed mb-6 font-semibold text-red-600">
              Essa negativa, além de injusta, é ilegal.
            </p>

            <h2 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              O que é a Carência no Plano de Saúde
            </h2>

            <p className="text-justify leading-relaxed mb-6">
              A carência é o período inicial do contrato em que o beneficiário ainda não tem acesso a determinados procedimentos. Trata-se de uma regra prevista na legislação, porém não é absoluta.
            </p>

            <p className="text-justify leading-relaxed mb-6">
              A própria Lei dos Planos de Saúde estabelece limites claros para a aplicação da carência, justamente para evitar que o consumidor fique desamparado em situações graves.
            </p>

            <div className="bg-blue-50 border-l-4 border-[#5b9bd5] p-6 my-8 rounded">
              <h3 className="font-bold text-[#1a2847] mb-3">Informação Importante</h3>
              <p className="text-gray-700">
                A carência não pode ser usada como justificativa para negar atendimento em situações de urgência ou emergência, exceto nas primeiras 24 horas após a contratação.
              </p>
            </div>

            <h2 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              Urgência e Emergência Afastam a Carência Contratual
            </h2>

            <p className="text-justify leading-relaxed mb-6">
              Havendo urgência ou emergência, a cobertura do atendimento pela operadora do plano passa a ser obrigatória, independentemente de o contrato estar ou não em período de carência, conforme dispõe o artigo 35 C da Lei nº 9.656 de 1998:
            </p>

            <div className="bg-gray-100 p-6 my-6 rounded border-l-4 border-[#1a2847]">
              <p className="font-semibold text-[#1a2847] mb-3">Art. 35 C. É obrigatória a cobertura do atendimento nos casos:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>I - De emergência:</strong> como tal definidos os que implicarem risco imediato de vida ou de lesões irreparáveis para o paciente, caracterizado em declaração do médico assistente.</li>
                <li><strong>II - De urgência:</strong> assim entendidos os resultantes de acidentes pessoais ou de complicações no processo gestacional.</li>
              </ul>
            </div>

            <p className="text-justify leading-relaxed mb-6">
              A única exceção admitida pela lei refere-se às primeiras 24 horas após a contratação do plano. Superado esse prazo, não há qualquer respaldo legal para a negativa de atendimento emergencial.
            </p>

            <h2 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              Cláusula Contratual Não Pode se Sobrepor ao Direito à Vida
            </h2>

            <p className="text-justify leading-relaxed mb-6">
              Ainda que o contrato contenha cláusula prevendo carência para internação, tal disposição não prevalece quando o quadro clínico é urgente ou emergencial.
            </p>

            <p className="text-justify leading-relaxed mb-6">
              O direito à vida, à saúde e à dignidade da pessoa humana se sobrepõe a qualquer cláusula restritiva. Utilizar o contrato como justificativa para negar atendimento nessas hipóteses configura prática abusiva, vedada pelo Código de Defesa do Consumidor.
            </p>

            <h2 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              Entendimento Pacífico da Justiça
            </h2>

            <p className="text-justify leading-relaxed mb-6">
              O tema já está amplamente pacificado na jurisprudência. O Tribunal de Justiça de São Paulo consolidou o entendimento por meio da Súmula nº 103:
            </p>

            <div className="bg-green-50 p-6 my-6 rounded border-l-4 border-green-600">
              <p className="text-gray-800 italic">
                "É abusiva a negativa de cobertura em atendimento de urgência e ou emergência a pretexto de que está em curso período de carência que não seja o prazo de 24 horas estabelecido na Lei nº 9.656 de 1998."
              </p>
            </div>

            <p className="text-justify leading-relaxed mb-6">
              No mesmo sentido, o Superior Tribunal de Justiça editou a Súmula nº 597:
            </p>

            <div className="bg-green-50 p-6 my-6 rounded border-l-4 border-green-600">
              <p className="text-gray-800 italic">
                "A cláusula contratual de plano de saúde que prevé carência para utilização dos serviços de assistência médica nas situações de emergência ou de urgência é considerada abusiva se ultrapassado o prazo máximo de 24 horas contado da data da contratação."
              </p>
            </div>

            <p className="text-justify leading-relaxed mb-6">
              Portanto, não há dúvida quanto à ilegalidade da recusa baseada exclusivamente em carência contratual.
            </p>

            <h2 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              Limitação de Tempo de Internação Também é Abusiva
            </h2>

            <p className="text-justify leading-relaxed mb-6">
              Outra prática comum das operadoras é autorizar apenas 12 ou 24 horas de internação durante o período de carência. Essa conduta também é considerada abusiva quando o quadro clínico exige permanência maior.
            </p>

            <p className="text-justify leading-relaxed mb-6">
              Quem define o tempo necessário de internação é o médico responsável pelo paciente, e não o plano de saúde.
            </p>

            <h2 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              O que Fazer em Caso de Negativa de Internação
            </h2>

            <p className="text-justify leading-relaxed mb-6">
              Diante de uma negativa, algumas medidas são essenciais:
            </p>

            <ul className="list-disc list-inside space-y-3 mb-6 text-gray-700">
              <li>Solicitar a negativa por escrito, ainda que por e-mail ou aplicativo</li>
              <li>Guardar laudos, exames e relatórios médicos</li>
              <li>Buscar imediatamente orientação jurídica especializada</li>
            </ul>

            <p className="text-justify leading-relaxed mb-6">
              Em situações de urgência, é comum que o Poder Judiciário conceda decisão liminar em poucas horas, determinando a imediata autorização da internação, inclusive com imposição de multa diária em caso de descumprimento.
            </p>

            <h2 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              Possibilidade de Indenização por Danos Morais
            </h2>

            <p className="text-justify leading-relaxed mb-6">
              Além da obrigação de custear o atendimento, a negativa indevida pode gerar o direito à indenização por danos morais, especialmente quando expõe o paciente a sofrimento, angústia, agravamento do quadro clínico ou risco à vida.
            </p>

            <p className="text-justify leading-relaxed mb-6">
              A recusa injustificada em momento de extrema vulnerabilidade ultrapassa o mero aborrecimento e viola direitos fundamentais do consumidor.
            </p>

            <h2 className="font-serif text-2xl font-bold text-[#1a2847] mt-8 mb-4">
              Conclusão
            </h2>

            <p className="text-justify leading-relaxed mb-6">
              O plano de saúde não pode negar internação em casos de urgência ou emergência, mesmo que o contrato esteja em período de carência, desde que ultrapassadas as primeiras 24 horas da contratação.
            </p>

            <p className="text-justify leading-relaxed mb-6">
              Se você ou alguém da sua família passou por essa situação, não aceite a negativa como definitiva. Informação, rapidez e orientação adequada fazem toda a diferença para garantir o direito à saúde.
            </p>
          </div>

          {/* CTA Section */}
          <div className="bg-[#1a2847] text-white rounded-lg p-8 my-12">
            <h3 className="font-serif text-2xl font-bold mb-4">
              Precisa de Orientação Jurídica Especializada?
            </h3>
            <p className="mb-6 text-gray-200">
              Nossos advogados estão prontos para ajudar você a defender seus direitos contra negativas indevidas de planos de saúde.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contato"
                className="bg-[#5b9bd5] hover:bg-[#3d7ab8] text-white font-bold py-3 px-6 rounded transition-colors inline-flex items-center justify-center gap-2"
              >
                Agendar Consulta
                <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/5511978960781"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white hover:bg-white hover:text-[#1a2847] text-white font-bold py-3 px-6 rounded transition-colors inline-flex items-center justify-center gap-2"
              >
                <Phone size={18} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Share Section */}
          <section className="border-t border-gray-200 pt-8 mt-12">
            <p className="font-bold text-[#1a2847] mb-4">Compartilhe este artigo:</p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="https://wa.me/?text=Confira este artigo sobre Plano de Saúde Não Pode Negar Internação - https://wilkertezoto.com/blog/plano-saude"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a
                href="https://instagram.com/share?url=https://wilkertezoto.com/blog/plano-saude&quote=Confira este artigo sobre Plano de Saúde Não Pode Negar Internação"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded transition-colors"
              >
                <Instagram size={18} />
                Instagram
              </a>
              <a
                href="mailto:?subject=Plano de Saúde Não Pode Negar Internação&body=Confira este artigo sobre Plano de Saúde Não Pode Negar Internação - https://wilkertezoto.com/blog/plano-saude"
                className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded transition-colors"
              >
                <Mail size={18} />
                Email
              </a>
            </div>
          </section>

          {/* Related Articles */}
          <div className="mt-12 pt-8 border-t border-gray-300">
            <h3 className="font-serif text-2xl font-bold text-[#1a2847] mb-6">
              Artigos Relacionados
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Link
                href="/blog/direitos-consumidor"
                className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow group"
              >
                <h4 className="font-bold text-[#1a2847] group-hover:text-[#5b9bd5] transition-colors mb-2">
                  Direitos do Consumidor: O que você precisa saber
                </h4>
                <p className="text-gray-600 text-sm">
                  Conheça seus direitos fundamentais como consumidor
                </p>
              </Link>
              <Link
                href="/blog/golpes-digitais"
                className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow group"
              >
                <h4 className="font-bold text-[#1a2847] group-hover:text-[#5b9bd5] transition-colors mb-2">
                  Golpes Digitais e Fraudes Bancárias
                </h4>
                <p className="text-gray-600 text-sm">
                  Proteja-se contra fraudes e golpes online
                </p>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
