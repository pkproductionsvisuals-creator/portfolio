/**
 * Textos, contactos e serviços do site.
 * Edite aqui: os componentes leem tudo deste ficheiro.
 */

export const profile = {
  firstName: 'PK',
  lastName: 'Fortes',
  brand: 'PK Productions',
  role: 'Design & Audio Visual Creator',
  tagline: 'Criar é expressar sem medo!',
  // Texto entre *asteriscos* aparece em itálico.
  intro:
    'Crio soluções visuais claras, funcionais e com identidade. Trabalho com marcas e projetos que valorizam comunicação bem pensada, fazendo seus clientes *sentirem* o produto.',
  servicesIntro:
    'Experiência em design gráfico institucional: criação de identidade visual (IDV), posts para social media e materiais editoriais como flyers, folders e cartões de visita. Domínio em criação e direção criativa audiovisual.',
  heroImage: 'hero.png',
  // Teste: foto de fundo no banner (deixa vazio para voltar ao recorte).
  heroBackground: 'costa.jpg',
  aboutImage: 'about.png',
  // Teste: foto rectangular no Sobre mim (deixa vazio para voltar ao recorte).
  aboutPhoto: 'costa.jpg',
  location: 'Cabo Verde',
  about: [
    'Sou designer gráfico e videomaker, com experiência em criativos institucionais e produção de vídeos (Reels) cinematográficos.',
    'Sou estudante de Engenharia Informática na Universidade Técnica do Atlântico e certificado em Soft Skills pela mesma universidade.',
  ],
  // Destaques mostrados na secção "Sobre". Use números reais
  // (ex.: { value: '50+', label: 'Projetos entregues' }) quando os tiver.
  highlights: [
    { value: 'Design', label: 'Gráfico & Branding' },
    { value: 'Vídeo', label: 'Reels & Institucionais' },
    { value: 'UTA', label: 'Eng. Informática' },
  ],
};

export const contact = {
  email: 'pk.productions.visuals@gmail.com',
  whatsappDisplay: '+238 582 65 64',
  whatsappNumber: '2385826564',
};

export const socials = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/alvo_agencym',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    url: `https://wa.me/${contact.whatsappNumber}`,
  },
  {
    id: 'email',
    label: 'Email',
    url: `mailto:${contact.email}`,
  },
];

export const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#videos', label: 'Vídeos' },
  { href: '#fotografia', label: 'Fotografia' },
  { href: '#contacto', label: 'Contacto' },
];

// O ícone é o nome de um ficheiro em src/assets/tools/
export const services = [
  {
    title: 'Materiais Digitais',
    tool: 'Photoshop',
    icon: 'photoshop.png',
    description:
      'Posts para redes sociais, flyers, banners publicitários e tratamento profissional de imagens.',
  },
  {
    title: 'Identidade Visual',
    tool: 'Illustrator',
    icon: 'ilustrator.png',
    description: 'Identidade visual completa com aplicação em mockups realistas. Branding e rebranding.',
  },
  {
    title: 'Design Editorial',
    tool: 'InDesign',
    icon: 'indesign.png',
    description: 'Folders, capas institucionais, menus e revistas, com atenção à hierarquia e tipografia.',
  },
  {
    title: 'Motion Design',
    tool: 'After Effects',
    icon: 'after-effects.png',
    description: 'Vídeos institucionais animados e animação de logotipos, modernos e profissionais.',
  },
  {
    title: 'Vídeos',
    tool: 'Premiere Pro',
    icon: 'premiere-pro.png',
    description: 'Vídeos promocionais e cinematográficos, com storytelling que transmite valor e identidade.',
  },
];

// Chaves públicas do EmailJS (formulário de contacto).
export const emailjsConfig = {
  publicKey: '4F1s83w7FtkTEoIrP',
  serviceId: 'service_30o3xtw',
  templateId: 'template_yne07tn',
};
