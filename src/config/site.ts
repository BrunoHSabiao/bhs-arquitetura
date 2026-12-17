// =====================================================================
// CONFIGURAÇÃO GERAL DO SITE — edite aqui os dados do escritório.
// Itens marcados com [EXEMPLO] devem ser substituídos.
// =====================================================================

export const SITE = {
  name: 'BHS Arquitetura e Urbanismo',
  short: 'BHS',
  city: 'Mirassol – SP',
  // [EXEMPLO] endereço, telefone e e-mail
  address: {
    street: 'Rua [EXEMPLO], 123 — Centro',
    locality: 'Mirassol',
    region: 'SP',
    postalCode: '15130-000',
    country: 'BR',
  },
  geo: { lat: -20.8169, lng: -49.5206 },
  phone: '+55 17 90000-0000',
  whatsapp: '5517900000000',
  email: 'contato@bhsarquitetura.com.br',
  social: {
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
    linkedin: 'https://linkedin.com/',
  },
  // Formulários (contato e newsletter) — serviço gratuito sem servidor.
  // 1. Crie uma conta grátis em https://formspree.io com o e-mail de destino.
  // 2. Crie dois formulários e cole os IDs abaixo (ex.: 'xyzabcd').
  // Enquanto o ID for 'SEU_ID', o envio mostra um aviso em vez de enviar.
  forms: {
    destinationEmail: 'contato@bhsarquitetura.com.br',
    contactFormspreeId: 'SEU_ID',
    newsletterFormspreeId: 'SEU_ID',
  },
};

export const formAction = (id: string) => `https://formspree.io/f/${id}`;
