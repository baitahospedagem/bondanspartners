import { PageHero } from '@/components/PageHero';

export const metadata = {
  title: 'Política de Privacidade | Bond & Partners Brasil',
  description:
    'Política de Privacidade e Proteção de Dados Pessoais da Bond & Partners em conformidade com a LGPD (Lei nº 13.709/2018).',
};

export default function PoliticaDePrivacidadePage() {
  return (
    <div className="text-[#FAFAFA] overflow-x-hidden">
      <PageHero
        title="Política de Privacidade"
        eyebrow="LGPD — LEI Nº 13.709/2018"
        breadcrumbLabel="Política de Privacidade"
        backgroundImage="/images/ref/map-background.png"
        backgroundMode="map"
      />

      <section className="pt-12 pb-[80px]">
        <div className="mx-auto max-w-4xl px-6 space-y-10 text-[15px] sm:text-[16px] leading-[1.75] text-[#B9B9B9]">
          <div className="space-y-4">
            <p className="text-sm text-[#D4AF5A]">Última atualização: Dezembro de 2026</p>
            <p>
              Esta Política de Privacidade descreve nossas diretrizes e procedimentos sobre a coleta, uso, armazenamento e proteção dos seus dados pessoais ao utilizar os serviços da <strong className="text-white">Bond &amp; Partners</strong>, em total conformidade com a Lei Geral de Proteção de Dados Pessoais do Brasil (<strong className="text-white">LGPD — Lei nº 13.709/2018</strong>).
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-[24px] sm:text-[28px] font-normal text-[#FAFAFA]">
              1. Interpretação e definições
            </h2>
            <p>
              Para os fins desta Política de Privacidade, aplicam-se as seguintes definições previstas na LGPD:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-white">Controlador:</strong> Bond &amp; Partners, responsável pelas decisões referentes ao tratamento de dados pessoais.</li>
              <li><strong className="text-white">Titular:</strong> pessoa natural a quem se referem os dados pessoais que são objeto de tratamento.</li>
              <li><strong className="text-white">Dados Pessoais:</strong> qualquer informação relacionada a pessoa natural identificada ou identificável.</li>
              <li><strong className="text-white">Dados de Uso:</strong> informações coletadas automaticamente pela utilização do site, como endereço IP, tipo de navegador, páginas visitadas e tempo de permanência.</li>
              <li><strong className="text-white">Cookies:</strong> pequenos arquivos armazenados no dispositivo do usuário para melhorar a experiência de navegação.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-[24px] sm:text-[28px] font-normal text-[#FAFAFA]">
              2. Tipos de dados coletados
            </h2>
            <p>
              Ao utilizar nossos formulários de contato, consultoria ou newsletter, podemos solicitar informações pessoalmente identificáveis, incluindo:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Nome completo e país de nascimento;</li>
              <li>Endereço de e-mail e número de telefone / WhatsApp;</li>
              <li>Interesse em programas de cidadania por investimento ou estruturação de negócios internacionais;</li>
              <li>Estrutura familiar e mensagens enviadas voluntariamente.</li>
            </ul>
            <p>
              Também coletamos Dados de Uso automaticamente durante a navegação para fins de segurança, desempenho e análise estatística.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-[24px] sm:text-[28px] font-normal text-[#FAFAFA]">
              3. Finalidade e base legal do tratamento
            </h2>
            <p>
              Tratamos seus dados pessoais com base no seu consentimento explícito, na execução de procedimentos preliminares relacionados a contrato ou no legítimo interesse, para as seguintes finalidades:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Responder às suas solicitações de consultoria confidencial e contato;</li>
              <li>Elaborar diagnósticos personalizados de cidadania por investimento e estruturação internacional;</li>
              <li>Enviar materiais informativos e atualizações estratégicas, quando autorizado;</li>
              <li>Cumprir obrigações legais, regulatórias e de prevenção à lavagem de dinheiro (compliance).</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-[24px] sm:text-[28px] font-normal text-[#FAFAFA]">
              4. Segurança e armazenamento dos dados
            </h2>
            <p>
              A confidencialidade e a proteção dos seus dados são prioridades absolutas na Bond &amp; Partners. Adotamos medidas técnicas e administrativas rigorosas contra acessos não autorizados, perda, alteração ou divulgação indevida. Os dados são mantidos apenas pelo período necessário ao cumprimento das finalidades descritas ou por exigência legal.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-[24px] sm:text-[28px] font-normal text-[#FAFAFA]">
              5. Direitos do titular (LGPD)
            </h2>
            <p>
              Em conformidade com o art. 18 da LGPD, você tem direito a solicitar a qualquer momento:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Confirmação da existência de tratamento e acesso aos seus dados;</li>
              <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
              <li>Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade;</li>
              <li>Revogação do consentimento previamente fornecido.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-[24px] sm:text-[28px] font-normal text-[#FAFAFA]">
              6. Links para outros sites e contato
            </h2>
            <p>
              Nosso site pode conter links para páginas externas que não são operadas por nós. Recomendamos a leitura das políticas de privacidade de terceiros ao acessá-los.
            </p>
            <p>
              Para exercer seus direitos previstos na LGPD ou esclarecer dúvidas sobre esta Política de Privacidade, entre em contato pelo e-mail:{' '}
              <a href="mailto:info@bondandpartners.com" className="text-[#EDD78E] underline hover:text-white">
                info@bondandpartners.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
