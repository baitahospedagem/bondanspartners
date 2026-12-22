import fs from 'fs';
import path from 'path';

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
}

export interface CountryProgram {
  slug: 'vanuatu' | 'turquia' | 'sao-tome-principe';
  name: string;
  title: string;
  subtitle: string;
  heroImage: string;
  overviewImage?: string;
  investmentFrom: string;
  processingTime: string;
  visaFreeCount: string;
  overview: string;
  benefits: string[];
  requirements: string[];
  processSteps: { step: string; title: string; description: string }[];
  faqs?: { question: string; answer: string }[];
  pricingTable?: {
    title?: string;
    headers: string[];
    rows: string[][];
  };
  bannerSection?: {
    title: string;
    subtitle?: string;
    items?: string[];
    backgroundImage: string;
  };
}

export interface ArticleItem {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
  author?: string;
  readTime: string;
}

export interface LeadItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  sourcePage: string;
  createdAt: string;
  pdfSent?: string;
}

export interface CmsData {
  heroSlides: HeroSlide[];
  teamPage: {
    title: string;
    subtitle: string;
    members: TeamMember[];
  };
  businessSetupPage: {
    title: string;
    subtitle: string;
    heroImage: string;
  overviewImage?: string;
    intro: string;
    services: { title: string; description: string }[];
    benefits: string[];
  };
  countries: Record<'vanuatu' | 'turquia' | 'sao-tome-principe', CountryProgram>;
  cbiInsights: ArticleItem[];
  blogPosts: ArticleItem[];
  contactPage: {
    title: string;
    subtitle: string;
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    officeHours: string;
  };
  formSettings: {
    destinationEmail: string;
    attachedPdfName: string;
    attachedPdfUrl: string;
    autoReplySubject: string;
    autoReplyMessage: string;
  };
  leads: LeadItem[];
}

const DATA_PATH = path.join(process.cwd(), 'data', 'cms.json');

export const defaultCmsData: CmsData = {
  heroSlides: [
    {
      id: 'slide-1',
      badge: 'Cidadania por Investimento & Mobilidade Global',
      title: 'Seu Segundo Passaporte com Segurança Jurídica e Estratégica',
      subtitle:
        'Assessoria especializada para brasileiros que buscam liberdade global, proteção patrimonial e dupla cidadania em Vanuatu, Turquia e São Tomé & Príncipe.',
      image: '/images/hero-passport.jpg',
      primaryBtnText: 'Explorar Programas',
      primaryBtnLink: '/segundo-passaporte',
      secondaryBtnText: 'Falar com Especialista',
      secondaryBtnLink: '/contato',
    },
    {
      id: 'slide-2',
      badge: 'Expansão Internacional de Negócios',
      title: 'Estruture sua Empresa Global em Jurisdições Estratégicas',
      subtitle:
        'Abertura de empresas, planejamento societário internacional e soluções completas de Business Setup para empresários e investidores brasileiros.',
      image: '/images/hero-business.jpg',
      primaryBtnText: 'Ver Soluções de Negócios',
      primaryBtnLink: '/negocios',
      secondaryBtnText: 'Agendar Consultoria',
      secondaryBtnLink: '/contato',
    },
  ],
  teamPage: {
    title: 'Nosso Time de Especialistas',
    subtitle:
      'Profissionais multidisciplinares com ampla experiência em direito internacional, imigração por investimento e estruturação patrimonial.',
    members: [
      {
        id: 't1',
        name: 'Henrique Bond',
        role: 'Sócio-Fundador & Estrategista Global',
        bio: 'Especialista em mobilidade global e cidadania por investimento, assessorando famílias e empresários brasileiros na conquista de residência e segundo passaporte.',
        image: '/images/team-1.jpg',
        linkedin: 'https://linkedin.com',
      },
      {
        id: 't2',
        name: 'Mariana Alencar',
        role: 'Diretora Jurídica & Compliance',
        bio: 'Responsável pela due diligence, conformidade internacional e acompanhamento rigoroso de cada processo junto aos órgãos governamentais.',
        image: '/images/team-2.jpg',
        linkedin: 'https://linkedin.com',
      },
      {
        id: 't3',
        name: 'Rafael Monteiro',
        role: 'Head de Business Setup & Patrimônio',
        bio: 'Atua na estruturação de empresas offshore, holdings internacionais e abertura de contas corporativas em jurisdições estratégicas.',
        image: '/images/team-3.jpg',
        linkedin: 'https://linkedin.com',
      },
    ],
  },
  businessSetupPage: {
    title: 'Negócios & Estruturação Internacional',
    subtitle:
      'Apoiamos empresários brasileiros na abertura de empresas no exterior, otimização tributária legal e expansão para mercados globais.',
    heroImage: '/images/hero-business.jpg',
    intro:
      'A Bond & Partners oferece assessoria ponta a ponta para quem deseja internacionalizar operações, proteger ativos e acessar mercados com maior eficiência fiscal e segurança jurídica.',
    services: [
      {
        title: 'Abertura de Empresas no Exterior',
        description:
          'Constituição societária rápida e em conformidade nas principais jurisdições internacionais, incluindo Emirados Árabes, Europa e ilhas estratégicas.',
      },
      {
        title: 'Holdings & Proteção Patrimonial',
        description:
          'Estruturas sob medida para sucessão familiar, blindagem patrimonial e gestão de investimentos globais.',
      },
      {
        title: 'Abertura de Contas Corporativas',
        description:
          'Suporte completo no relacionamento com bancos internacionais e instituições financeiras de primeira linha.',
      },
      {
        title: 'Residência para Empreendedores',
        description:
          'Integração entre a abertura da empresa e a obtenção de vistos de residência para sócios e familiares.',
      },
    ],
    benefits: [
      'Atendimento consultivo 100% em português',
      'Conformidade rigorosa com normas internacionais (AML/KYC)',
      'Rede global de parceiros jurídicos e contábeis',
      'Acompanhamento contínuo pós-abertura',
    ],
  },
  countries: {
    vanuatu: {
      slug: 'vanuatu',
      name: 'Vanuatu',
      title: 'Cidadania por Investimento em Vanuatu',
      subtitle:
        'Um dos programas de segundo passaporte mais rápidos do mundo, com aprovação ágil e benefícios fiscais expressivos.',
      heroImage: '/images/vanuatu.jpg',
      investmentFrom: 'A partir de US$ 130.000',
      processingTime: '30 a 60 dias',
      visaFreeCount: '90+ países e territórios',
      overview:
        'O Programa de Cidadania por Investimento de Vanuatu permite que investidores brasileiros e suas famílias obtenham um segundo passaporte de forma ágil, sem exigência de residência física prévia.',
      benefits: [
        'Processo 100% remoto, sem necessidade de viajar a Vanuatu',
        'Aprovação rápida em cerca de 30 a 60 dias',
        'Isenção de impostos sobre renda global, herança e ganhos de capital',
        'Inclusão de cônjuge, filhos dependentes e pais',
      ],
      requirements: [
        'Contribuição ao Fundo de Desenvolvimento Nacional',
        'Certidão de antecedentes criminais limpa',
        'Comprovação de origem lícita dos recursos',
        'Passaporte brasileiro válido e documentação pessoal',
      ],
      processSteps: [
        { step: '01', title: 'Análise Inicial', description: 'Avaliação de perfil e pré-checagem documental com nossa equipe.' },
        { step: '02', title: 'Due Diligence', description: 'Submissão ao governo de Vanuatu para verificação de antecedentes.' },
        { step: '03', title: 'Aporte Financeiro', description: 'Realização do investimento oficial após aprovação preliminar.' },
        { step: '04', title: 'Emissão do Passaporte', description: 'Juramento remoto ou presencial e entrega do novo passaporte.' },
      ],
    },
    turquia: {
      slug: 'turquia',
      name: 'Turquia',
      title: 'Cidadania por Investimento na Turquia',
      subtitle:
        'Acesso estratégico entre Europa e Ásia com possibilidade de investimento imobiliário rentável.',
      heroImage: '/images/turquia.jpg',
      investmentFrom: 'A partir de US$ 400.000',
      processingTime: '4 a 6 meses',
      visaFreeCount: '110+ países e territórios',
      overview:
        'O programa turco de cidadania por investimento é ideal para brasileiros que desejam investir em imóveis de alto padrão em Istambul ou outras regiões em crescimento, garantindo cidadania plena para toda a família.',
      benefits: [
        'Investimento em ativos reais (imóveis) com potencial de valorização e renda',
        'Possibilidade de venda do imóvel após 3 anos mantendo a cidadania',
        'Elegibilidade ao visto E-2 dos Estados Unidos (para cidadãos turcos)',
        'Sem exigência de residência mínima na Turquia',
      ],
      requirements: [
        'Aquisição de imóvel de no mínimo US$ 400.000 (ou depósito bancário equivalente)',
        'Manutenção do ativo por pelo menos 3 anos',
        'Documentação civil apostilada e traduzida',
        'Aprovação na checagem de segurança governamental',
      ],
      processSteps: [
        { step: '01', title: 'Seleção do Ativo', description: 'Curadoria de imóveis elegíveis com alta liquidez e retorno.' },
        { step: '02', title: 'Aquisição & Registro', description: 'Compra segura com escritura (Tapu) e laudo oficial.' },
        { step: '03', title: 'Pedido de Residência', description: 'Emissão da autorização de residência como etapa intermediária.' },
        { step: '04', title: 'Cidadania & Passaporte', description: 'Aprovação final e emissão do passaporte turco.' },
      ],
    },
    'sao-tome-principe': {
      slug: 'sao-tome-principe',
      name: 'São Tomé & Príncipe',
      title: 'Cidadania por Investimento em São Tomé & Príncipe',
      subtitle:
        'Uma oportunidade exclusiva em país de língua portuguesa com forte potencial de desenvolvimento e conexão lusófona.',
      heroImage: '/images/sao-tome.jpg',
      investmentFrom: 'Sob consulta',
      processingTime: '3 a 5 meses',
      visaFreeCount: 'Acesso facilitado na CPLP e África',
      overview:
        'Para brasileiros, São Tomé & Príncipe oferece uma vantagem cultural e linguística única: o idioma oficial é o português. O programa de cidadania por investimento abre portas para negócios na África Central e na Comunidade dos Países de Língua Portuguesa.',
      benefits: [
        'Mesmo idioma (Português), facilitando integração e negócios',
        'Excelente custo-benefício para diversificação de nacionalidade',
        'Ambiente estável e em crescimento no setor de turismo e energia',
        'Assessoria jurídica completa da Bond & Partners',
      ],
      requirements: [
        'Investimento qualificado conforme diretrizes vigentes',
        'Comprovação de idoneidade e origem de fundos',
        'Documentação pessoal completa e regularizada',
        'Aprovação pelas autoridades competentes',
      ],
      processSteps: [
        { step: '01', title: 'Consultoria Estratégica', description: 'Alinhamento de objetivos e verificação de elegibilidade.' },
        { step: '02', title: 'Estruturação Documental', description: 'Preparação e validação de toda a documentação exigida.' },
        { step: '03', title: 'Protocolo Oficial', description: 'Submissão do processo e acompanhamento junto aos órgãos locais.' },
        { step: '04', title: 'Concessão da Cidadania', description: 'Finalização do processo e entrega dos documentos oficiais.' },
      ],
    },
  },
  cbiInsights: [
    {
      slug: 'the-global-rise-of-second-citizenship-in-2025-top-nationalities-motivations-and-market-trends',
      title: 'A Ascensão Global da Segunda Cidadania em 2025: Principais Nacionalidades, Motivações e Tendências',
      excerpt:
        'Entenda por que investidores brasileiros e famílias de alta renda estão acelerando a busca por um segundo passaporte como estratégia de proteção e liberdade.',
      content:
        'Nos últimos anos, a busca por uma segunda cidadania deixou de ser apenas um luxo para se tornar uma ferramenta essencial de planejamento patrimonial e mobilidade global.\n\nPara o público brasileiro, fatores como instabilidade cambial, carga tributária e o desejo de acesso facilitado a mercados internacionais impulsionam a demanda por programas sólidos como Vanuatu, Turquia e São Tomé & Príncipe.\n\nNeste artigo, analisamos as principais motivações dos investidores, os critérios de due diligence cada vez mais rigorosos e como escolher o programa ideal para o seu perfil familiar e empresarial.',
      image: '/images/insight-1.jpg',
      date: '2025-02-15',
      category: 'Tendências Globais',
      readTime: '5 min',
    },
    {
      slug: 'kuwait-introduces-long-term-investor-residency-a-new-opportunity-in-the-gulf',
      title: 'Kuwait Introduz Residência de Longo Prazo para Investidores: Uma Nova Oportunidade no Golfo',
      excerpt:
        'Análise das novas regras de residência no Kuwait e o impacto no cenário de migração por investimento no Oriente Médio.',
      content:
        'O mercado do Golfo Pérsico continua se abrindo para capital estrangeiro e talentos globais. Com a introdução da residência de longo prazo para investidores no Kuwait, abre-se uma nova frente de oportunidades para empresários interessados na região.\n\nA Bond & Partners acompanha de perto cada atualização regulatória para oferecer aos clientes brasileiros uma visão clara sobre onde alocar capital com segurança.',
      image: '/images/insight-2.jpg',
      date: '2025-02-10',
      category: 'Oriente Médio',
      readTime: '4 min',
    },
    {
      slug: 'visa-in-dubai-complete-guide-for-2025',
      title: 'Visto em Dubai: Guia Completo para 2025',
      excerpt:
        'Tudo o que brasileiros precisam saber sobre Golden Visa, abertura de empresa e residência fiscal nos Emirados Árabes Unidos.',
      content:
        'Dubai consolidou-se como um dos destinos favoritos de empresários brasileiros em busca de segurança, infraestrutura de ponta e eficiência tributária.\n\nNeste guia completo, detalhamos as principais categorias de visto, os custos envolvidos na abertura de empresa e os requisitos para o Golden Visa de 10 anos.',
      image: '/images/insight-3.jpg',
      date: '2025-01-28',
      category: 'Emirados Árabes',
      readTime: '6 min',
    },
    {
      slug: 'dominica-citizenship-by-investment-your-complete-2025-guide',
      title: 'Cidadania por Investimento em Dominica: Seu Guia Completo para 2025',
      excerpt:
        'Como funciona o programa caribenho, requisitos atualizados e comparativo com alternativas como Vanuatu e Turquia.',
      content:
        'Dominica mantém um dos programas de cidadania por investimento mais tradicionais do Caribe. Neste artigo, explicamos os requisitos atualizados, prazos e como ele se compara às opções de foco da Bond & Partners para brasileiros.',
      image: '/images/insight-4.jpg',
      date: '2025-01-20',
      category: 'Caribe',
      readTime: '5 min',
    },
    {
      slug: 'global-investment-migration-in-2025-a-market-under-realignment',
      title: 'Migração por Investimento Global em 2025: Um Mercado em Realinhamento',
      excerpt:
        'Mudanças regulatórias na Europa e novas oportunidades em jurisdições ágeis estão redesenhando o mapa da cidadania global.',
      content:
        'Com o encerramento ou endurecimento de diversos Golden Visas europeus, investidores globais estão redirecionando seus olhares para jurisdições mais ágeis e transparentes.\n\nExploramos como Vanuatu, Turquia e São Tomé & Príncipe ganham protagonismo nesse novo cenário.',
      image: '/images/insight-5.jpg',
      date: '2025-01-12',
      category: 'Análise de Mercado',
      readTime: '5 min',
    },
    {
      slug: 'invest-in-istanbuls-future-landmark-towers-and-the-turkish-citizenship-opportunity',
      title: 'Invista no Futuro de Istambul: Torres Icônicas e a Oportunidade da Cidadania Turca',
      excerpt:
        'Como unir valorização imobiliária em Istambul com a conquista do passaporte turco para toda a família.',
      content:
        'Istambul vive um ciclo de transformação urbana e valorização imobiliária. Ao investir US$ 400.000 em empreendimentos selecionados, investidores brasileiros conquistam não apenas um ativo sólido em moeda forte, mas também o direito à cidadania turca.',
      image: '/images/turquia.jpg',
      date: '2025-01-05',
      category: 'Turquia',
      readTime: '6 min',
    },
  ],
  blogPosts: [
    {
      slug: 'a-ascensao-global-da-segunda-cidadania-em-2025',
      title: 'A ascensão global da segunda cidadania em 2025: principais nacionalidades, motivações e tendências',
      category: 'CBI Insights',
      date: '04 Dez 2025',
      readTime: '4 min',
      image: 'https://bondandpartners.com/wp-content/uploads/2025/12/post-8.jpg',
      excerpt: 'Em 2025, a segunda cidadania deixou de ser um luxo para se tornar um ativo estratégico essencial para proteção patrimonial, mobilidade global e planejamento familiar.',
      content:
        'Em 2025, a segunda cidadania deixou de ser um luxo para se tornar um ativo crítico na estratégia pessoal e financeira. Indivíduos de alto patrimônio, empreendedores, profissionais remotos e famílias com visão global estão garantindo cada vez mais um segundo passaporte como proteção contra instabilidades geopolíticas e restrições de mobilidade.\n\nEntre as principais motivações estão o acesso ampliado a viagens sem visto, a diversificação jurisdicional de ativos, a otimização tributária legal e a garantia de oportunidades educacionais e profissionais para as próximas gerações.\n\nMercados como Caribe, Turquia, Vanuatu e novos programas emergentes lideram a demanda global, com processos cada vez mais rigorosos em due diligence e transparência.',
    },
    {
      slug: 'kuwait-introduz-residencia-de-longo-prazo-para-investidores',
      title: 'Kuwait introduz residência de longo prazo para investidores: uma nova oportunidade no Golfo',
      category: 'CBI Insights',
      date: '28 Nov 2025',
      readTime: '4 min',
      image: 'https://bondandpartners.com/wp-content/uploads/2025/11/kuwait-1.jpg',
      excerpt: 'Com seu novo sistema aprovado de residência de longo prazo para investidores, o Kuwait torna-se o último membro do CCG a oferecer uma via dedicada a investidores estrangeiros.',
      content:
        'O Kuwait deu um passo importante na reformulação do cenário de imigração da região do Golfo. Com seu recém-aprovado sistema de residência de longo prazo para investidores, o país torna-se o último membro do Conselho de Cooperação do Golfo (CCG) a introduzir formalmente uma via dedicada para investidores estrangeiros.\n\nA medida visa atrair capital internacional, talentos qualificados e empresas que buscam presença estratégica no Oriente Médio, oferecendo maior previsibilidade jurídica e estabilidade para operações regionais.',
    },
    {
      slug: 'visto-em-dubai-guia-completo-para-2025',
      title: 'Visto em Dubai: guia completo para 2025',
      category: 'CBI Insights',
      date: '25 Nov 2025',
      readTime: '4 min',
      image: 'https://bondandpartners.com/wp-content/uploads/2025/01/dubai-bondandpartners.webp',
      excerpt: 'Dubai consolidou-se como um dos centros mais dinâmicos do mundo para negócios, inovação e estilo de vida, atraindo empreendedores e investidores globais.',
      content:
        'Dubai tornou-se uma das cidades mais dinâmicas do mundo — um hub global para negócios, inovação e estilo de vida. Com seu sistema tributário competitivo, localização estratégica e economia sólida, continua atraindo empreendedores, investidores e profissionais qualificados de todos os cantos do planeta.\n\nEntre as principais opções de residência estão o Golden Visa de 10 anos (para investidores imobiliários e empreendedores), vistos vinculados à abertura de empresas em Free Zones e vistos para trabalho remoto.',
    },
    {
      slug: 'cidadania-por-investimento-da-dominica-guia-completo-2025',
      title: 'Cidadania por investimento da Dominica: guia completo 2025',
      category: 'CBI Insights',
      date: '22 Nov 2025',
      readTime: '4 min',
      image: 'https://bondandpartners.com/wp-content/uploads/2025/11/dominica-1.jpg',
      excerpt: 'Conhecida como a "Ilha da Natureza do Caribe", a Dominica mantém um dos programas de cidadania por investimento mais confiáveis e econômicos do mundo.',
      content:
        'A Dominica, conhecida mundialmente como a "Ilha da Natureza do Caribe", consolidou-se como um dos programas de Cidadania por Investimento (CBI) mais confiáveis e eficientes em custo-benefício para indivíduos e famílias que buscam um segundo passaporte.\n\nO programa oferece duas rotas principais: contribuição direta ao Fundo de Diversificação Econômica ou investimento em projetos imobiliários aprovados pelo governo, com inclusão familiar e processo 100% remoto.',
    },
    {
      slug: 'migracao-de-investimentos-global-em-2025-mercado-em-realinhamento',
      title: 'Migração de investimentos global em 2025: um mercado em realinhamento',
      category: 'CBI Insights',
      date: '14 Nov 2025',
      readTime: '4 min',
      image: 'https://bondandpartners.com/wp-content/uploads/2025/06/1679.jpg',
      excerpt: 'O cenário de migração por investimento em 2025 passa por uma das maiores transformações dos últimos anos, impulsionado por novas regras e demanda crescente.',
      content:
        'O cenário de migração por investimento em 2025 está passando por uma das mudanças mais significativas dos últimos anos. Programas que antes dominavam o mercado perderam ritmo, enquanto opções anteriormente pouco exploradas ampliam rapidamente sua participação.\n\nO setor está se recalibrando, impulsionado por padrões mais rigorosos de due diligence, acordos internacionais de transparência e pela busca dos investidores por jurisdições com maior previsibilidade e agilidade.',
    },
    {
      slug: 'invista-no-futuro-de-istambul-landmark-towers-e-cidadania-turca',
      title: 'Invista no futuro de Istambul: Landmark Towers e a oportunidade de cidadania turca',
      category: 'CBI Insights',
      date: '06 Nov 2025',
      readTime: '4 min',
      image: 'https://bondandpartners.com/wp-content/uploads/2025/11/gun-batimi2-1-1024x510-1.jpg',
      excerpt: 'Localizado em Şişli, um dos distritos empresariais e residenciais mais estratégicos de Istambul, o Landmark Towers une valorização imobiliária e cidadania turca.',
      content:
        'Erguendo-se no coração de Şişli, um dos distritos comerciais e residenciais mais estratégicos de Istambul, o Landmark Towers representa um novo capítulo no desenvolvimento urbano da cidade.\n\nCom cinco torres ultramodernas e infraestrutura completa, o empreendimento qualifica investidores estrangeiros e suas famílias para o programa de Cidadania Turca por Investimento Imobiliário a partir de US$ 400.000.',
    },
    {
      slug: 'lancamento-transformador-da-cidadania-por-investimento-de-sao-tome',
      title: 'O lançamento transformador da cidadania por investimento de São Tomé e Príncipe',
      category: 'CBI Insights',
      date: '31 Out 2025',
      readTime: '4 min',
      image: 'https://bondandpartners.com/wp-content/uploads/2025/10/STM2.png',
      excerpt: 'O governo de São Tomé e Príncipe lançou seu programa de CBI como ferramenta estratégica de transformação nacional, com foco em infraestrutura, energia e saúde.',
      content:
        'O governo de São Tomé e Príncipe declarou sua intenção clara: utilizar o conceito de Cidadania por Investimento não apenas como fonte de receita, mas como ferramenta estratégica de transformação nacional.\n\nOs recursos das contribuições são direcionados ao Fundo Nacional de Transformação, destinados a melhorias de infraestrutura, projetos de energia renovável e saúde, oferecendo aos investidores lusófonos uma rota ágil e acessível para um segundo passaporte.',
    },
    {
      slug: 'como-planejar-seu-segundo-passaporte-sendo-brasileiro',
      title: 'Como Planejar Seu Segundo Passaporte Sendo Brasileiro: Passo a Passo',
      excerpt:
        'Descubra os documentos necessários, prazos médios e cuidados jurídicos para obter sua segunda cidadania sem imprevistos.',
      content:
        'Obter um segundo passaporte é uma decisão estratégica que envolve planejamento financeiro, organização documental e escolha correta da jurisdição.\n\nNeste artigo, nossa equipe detalha o passo a passo completo para brasileiros que desejam iniciar o processo ainda este ano.',
      image: '/images/hero-passport.jpg',
      date: '2025-02-18',
      category: 'Planejamento',
      author: 'Henrique Bond',
      readTime: '4 min',
    },
    {
      slug: 'vanuatu-vs-turquia-qual-o-melhor-programa-para-voce',
      title: 'Vanuatu vs. Turquia: Qual o Melhor Programa de Cidadania para Você?',
      excerpt:
        'Comparamos investimento mínimo, prazo de aprovação, benefícios fiscais e mobilidade entre os dois programas.',
      content:
        'Enquanto Vanuatu se destaca pela velocidade extrema (30 a 60 dias) e isenção fiscal, a Turquia atrai quem busca investir em imóveis com potencial de retorno e acesso ao visto E-2 dos EUA.\n\nVeja nossa tabela comparativa e descubra qual faz mais sentido para o seu momento.',
      image: '/images/vanuatu.jpg',
      date: '2025-02-08',
      category: 'Comparativos',
      author: 'Mariana Alencar',
      readTime: '5 min',
    },
  ],
  contactPage: {
    title: 'Fale com a Bond & Partners',
    subtitle:
      'Agende uma consultoria confidencial com nossos especialistas em cidadania por investimento e negócios internacionais.',
    address: 'Av. Brigadeiro Faria Lima, São Paulo - SP | Escritórios Internacionais',
    phone: '+55 (11) 99999-9999',
    whatsapp: '+5511999999999',
    email: 'info@bondandpartners.com',
    officeHours: 'Segunda a Sexta, das 09h às 18h (BRT)',
  },
  formSettings: {
    destinationEmail: 'info@bondandpartners.com',
    attachedPdfName: 'Guia-Segundo-Passaporte-Bond-Partners.pdf',
    attachedPdfUrl: '',
    autoReplySubject: 'Recebemos sua solicitação — Bond & Partners',
    autoReplyMessage:
      'Obrigado pelo contato! Em anexo enviamos nosso material exclusivo. Um de nossos especialistas retornará em breve.',
  },
  leads: [],
};

export function readCmsData(): CmsData {
  try {
    if (!fs.existsSync(DATA_PATH)) {
      fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
      fs.writeFileSync(DATA_PATH, JSON.stringify(defaultCmsData, null, 2), 'utf-8');
      return defaultCmsData;
    }
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(raw) as CmsData;
  } catch {
    return defaultCmsData;
  }
}

export function writeCmsData(data: CmsData): void {
  fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), 'utf-8');
}
