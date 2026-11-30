/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFÓLIO: adicione trabalhos aqui. Não precisa mexer em componentes.
 * ─────────────────────────────────────────────────────────────
 *
 * 1. Copie a imagem para  src/assets/projects/  (PNG ou JPG, idealmente ≥ 1080px de largura)
 * 2. Adicione um item:
 *      { type: 'image', title: 'Nome', client: 'Cliente', category: 'social', image: 'ficheiro.png' }
 *
 * Vídeos ficam em src/data/videos.js. Galerias (editorial, fotografia) em src/data/galleries.js.
 *
 * Campos opcionais
 *   featured  true = aparece primeiro na grelha.
 *   year      ano do trabalho.
 *
 * A ordem da lista é a ordem no site.
 */

export const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'social', label: 'Social Media' },
  { id: 'branding', label: 'Identidade Visual' },
];

export const projects = [
  // ── Social media ────────────────────────────────────────
  {
    type: 'image',
    title: 'Programa de Liderança Transformacional',
    client: 'IPDD',
    category: 'social',
    image: 'POST.v1.PKPRO.png',
    featured: true,
  },
  {
    type: 'image',
    title: 'Executive Harmony 360°',
    client: 'IPDD',
    category: 'social',
    image: '360.PKPRO.v2.png',
    featured: true,
  },
  {
    type: 'image',
    title: 'Diagnóstico de Sustentabilidade',
    client: 'Alliance Consult',
    category: 'social',
    image: '1_Static.png',
  },
  {
    type: 'image',
    title: 'Tecnologia em Destaque',
    client: 'Alliance Consult',
    category: 'social',
    image: '7_Static.png',
  },
  {
    type: 'image',
    title: 'Visto para Nómadas Digitais',
    client: 'Prime Coworking',
    category: 'social',
    image: 'Visto.eng.png',
  },
  {
    type: 'image',
    title: 'Exposição de Arte',
    client: 'Prime Coworking',
    category: 'social',
    image: '27.11.25_POST.png',
  },
  {
    type: 'image',
    title: 'Formação em Gestão Estratégica',
    client: 'Alliance Academy',
    category: 'social',
    image: '24.07.25_Post.v10.png',
  },
  {
    type: 'image',
    title: 'Nossos Serviços',
    client: 'Alliance Consult',
    category: 'social',
    image: '04.09.25_Post.png',
  },

  // ── Identidade visual ───────────────────────────────────
  {
    type: 'image',
    title: 'Logótipo',
    client: 'Alvo Agency',
    category: 'branding',
    image: 'alvo.png',
    featured: true,
  },
  {
    type: 'image',
    title: 'Logótipo',
    client: 'Sareis Imoinvest',
    category: 'branding',
    image: 'sareis.png',
  },
  {
    type: 'image',
    title: 'Logótipo',
    client: 'MornaBlues',
    category: 'branding',
    image: 'mornablues.png',
  },
  {
    type: 'image',
    title: 'Logótipo',
    client: 'Alliance Consult',
    category: 'branding',
    image: 'alliance.png',
  },
];
