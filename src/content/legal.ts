/**
 * Textos legais do site (Política de Privacidade e Termos de Uso).
 * Dados da empresa (cartão CNPJ emitido em 13/10/2026): trocar só aqui.
 */

export const EMPRESA = {
  razaoSocial: "Antiparadigma Treinamentos e Consultorias LTDA",
  cnpj: "65.817.161/0001-18",
  email: "contato@antiparadigma.com.br",
  cidade: "Rio Grande, Rio Grande do Sul",
};

export const ATUALIZADO_EM = "7 de dezembro de 2026";

export type Secao = { titulo: string; paragrafos?: string[]; itens?: string[] };

export const privacidade: Secao[] = [
  {
    titulo: "1. Quem somos",
    paragrafos: [
      `Esta política explica como ${EMPRESA.razaoSocial}, inscrita no CNPJ ${EMPRESA.cnpj}, responsável pela Formação em Ciência Sistêmica conduzida por Jonas Peres, trata os dados pessoais de quem visita este site, faz uma aplicação ou deixa o contato em nossos anúncios.`,
      "Seguimos a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, a LGPD).",
    ],
  },
  {
    titulo: "2. Quais dados coletamos",
    itens: [
      "Dados que você informa: nome, e-mail, telefone ou WhatsApp, cidade e as respostas que você der no formulário de aplicação ou no formulário de cadastro dos nossos anúncios no Instagram e no Facebook.",
      "Dados de contato quando você entra na nossa comunidade ou fala com a nossa equipe pelo WhatsApp ou por e-mail: nome, número e o conteúdo das mensagens.",
      "Dados de navegação: páginas visitadas, tipo de aparelho, origem do acesso (por exemplo, o anúncio ou o link que trouxe você até aqui) e dados técnicos coletados por cookies e ferramentas de análise.",
    ],
  },
  {
    titulo: "3. Para que usamos os seus dados",
    itens: [
      "Entrar em contato com você sobre a Formação em Ciência Sistêmica, responder dúvidas e enviar as condições de inscrição.",
      "Analisar a sua aplicação e conduzir as etapas de inscrição e matrícula.",
      "Enviar comunicados sobre turmas, encontros, conteúdos e eventos relacionados à formação. Você pode pedir para não receber mais a qualquer momento.",
      "Medir o resultado do site e dos anúncios e melhorar a nossa comunicação.",
      "Cumprir obrigações legais, fiscais e contratuais.",
    ],
  },
  {
    titulo: "4. Bases legais",
    paragrafos: [
      "Tratamos os seus dados com base no seu consentimento, quando você preenche um formulário ou entra na comunidade; na execução de procedimentos preliminares a um contrato, quando você se inscreve na formação; no nosso legítimo interesse, para medir e melhorar a comunicação, sempre respeitando os seus direitos; e no cumprimento de obrigações legais.",
    ],
  },
  {
    titulo: "5. Com quem compartilhamos",
    paragrafos: ["Não vendemos os seus dados. Eles são compartilhados apenas com serviços que usamos para operar a formação, e só na medida do necessário:"],
    itens: [
      "Google (formulários, planilhas, e-mail, análise de acesso ao site e medição de anúncios no Google Ads);",
      "Meta (Instagram, Facebook e WhatsApp), incluindo os formulários de cadastro dos anúncios, a medição de anúncios pelo Pixel da Meta e a nossa comunidade;",
      "plataformas de pagamento e de emissão de nota fiscal, quando houver matrícula;",
      "autoridades públicas, quando a lei exigir.",
    ],
  },
  {
    titulo: "6. Cookies",
    paragrafos: [
      "Usamos cookies e tecnologias parecidas para entender como o site é usado e para medir o resultado dos anúncios. Você pode bloquear ou apagar cookies nas configurações do seu navegador. Algumas partes do site podem funcionar de forma diferente sem eles.",
    ],
  },
  {
    titulo: "7. Por quanto tempo guardamos",
    paragrafos: [
      "Guardamos os dados de quem fez aplicação ou deixou o contato e não se matriculou por até 2 anos, ou até você pedir a exclusão. Os dados de alunos são guardados enquanto durar a formação e pelo prazo exigido pela legislação fiscal e contratual.",
    ],
  },
  {
    titulo: "8. Como protegemos",
    paragrafos: [
      "O acesso aos dados é restrito à equipe que precisa deles para o atendimento, e usamos serviços com medidas de segurança reconhecidas. Nenhum sistema é totalmente imune a incidentes; se algum acontecer e puder trazer risco a você, avisaremos conforme a LGPD.",
    ],
  },
  {
    titulo: "9. Os seus direitos",
    paragrafos: ["A qualquer momento, você pode pedir:"],
    itens: [
      "a confirmação de que tratamos os seus dados e o acesso a eles;",
      "a correção de dados incompletos, inexatos ou desatualizados;",
      "a anonimização, o bloqueio ou a exclusão de dados desnecessários ou tratados em desacordo com a lei;",
      "a portabilidade dos dados para outro fornecedor;",
      "a exclusão dos dados tratados com base no seu consentimento e a revogação desse consentimento;",
      "informações sobre com quem compartilhamos os seus dados.",
    ],
  },
  {
    titulo: "10. Como falar com a gente",
    paragrafos: [
      `Para exercer qualquer direito ou tirar dúvidas sobre esta política, escreva para ${EMPRESA.email}. Respondemos no prazo previsto na LGPD. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).`,
    ],
  },
  {
    titulo: "11. Mudanças nesta política",
    paragrafos: [
      "Podemos atualizar esta política quando mudarem os nossos serviços ou a lei. A data da última atualização fica sempre no topo desta página.",
    ],
  },
];

export const termos: Secao[] = [
  {
    titulo: "1. Sobre este site",
    paragrafos: [
      `Este site apresenta a Formação em Ciência Sistêmica conduzida por Jonas Peres e é mantido por ${EMPRESA.razaoSocial}, CNPJ ${EMPRESA.cnpj}. Ao usar o site, você concorda com estes termos.`,
    ],
  },
  {
    titulo: "2. Informações sobre a formação",
    paragrafos: [
      "Datas, formato, local e condições divulgados aqui podem ser ajustados. As condições válidas para a sua inscrição são as enviadas pela nossa equipe depois da aplicação e as que constarem no contrato de matrícula.",
      "Fazer a aplicação ou deixar o contato não garante vaga nem cria obrigação de compra.",
    ],
  },
  {
    titulo: "3. Natureza do conteúdo",
    paragrafos: [
      "A formação e os conteúdos deste site têm caráter educacional e de desenvolvimento pessoal. Eles não substituem diagnóstico, tratamento ou acompanhamento médico, psicológico ou de qualquer outro profissional de saúde.",
    ],
  },
  {
    titulo: "4. Propriedade intelectual",
    paragrafos: [
      "Textos, imagens, vídeos, marcas e materiais deste site pertencem a Jonas Peres ou à empresa responsável, ou são usados com autorização. Não é permitido copiar, reproduzir ou distribuir esse conteúdo sem autorização por escrito.",
    ],
  },
  {
    titulo: "5. Links para outros sites",
    paragrafos: [
      "O site pode levar para serviços de terceiros, como Google Forms, Instagram e WhatsApp. Esses serviços têm regras e políticas próprias, pelas quais não respondemos.",
    ],
  },
  {
    titulo: "6. Privacidade",
    paragrafos: ["O tratamento dos seus dados pessoais está descrito na nossa Política de Privacidade."],
  },
  {
    titulo: "7. Lei e foro",
    paragrafos: [
      `Estes termos seguem a legislação brasileira. Fica eleito o foro da comarca de ${EMPRESA.cidade}, ressalvado o direito do consumidor de propor ação no foro do seu domicílio.`,
    ],
  },
  {
    titulo: "8. Contato",
    paragrafos: [`Dúvidas sobre estes termos: ${EMPRESA.email}.`],
  },
];
