/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFÓLIO: adicione trabalhos aqui. Não precisa mexer em componentes.
 * ─────────────────────────────────────────────────────────────
 *
 * IMAGEM
 *   1. Copie o ficheiro para  src/assets/projects/  (PNG ou JPG, idealmente ≥ 1080px de largura)
 *   2. Adicione um item:
 *      { type: 'image', title: 'Nome', client: 'Cliente', category: 'social', image: 'ficheiro.png' }
 *
 * VÍDEO NO VIMEO (recomendado para vídeos pesados)
 *      { type: 'video', title: 'Nome', category: 'video', vimeoId: '123456789' }
 *
 * VÍDEO NO YOUTUBE
 *      { type: 'video', title: 'Nome', category: 'video', youtubeId: 'dQw4w9WgXcQ' }
 *
 * VÍDEO NO PRÓPRIO SITE (curto, < 20 MB)
 *   1. Copie o .mp4 para  public/videos/
 *   2. { type: 'video', title: 'Nome', category: 'video', src: 'videos/ficheiro.mp4', poster: 'capa.jpg' }
 *
 * Campos opcionais
 *   poster    capa do vídeo (ficheiro em src/assets/projects/). Sem capa, o Vimeo/YouTube fornece uma.
 *   featured  true = aparece primeiro na grelha.
 *   year      ano do trabalho.
 *
 * A ordem da lista é a ordem no site.
 */

export const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'social', label: 'Social Media' },
  { id: 'branding', label: 'Identidade Visual' },
  { id: 'video', label: 'Vídeo' },
];

export const projects = [
  // ── Vídeos ──────────────────────────────────────────────
  {
    type: 'video',
    title: 'Vídeo institucional',
    client: 'Alvo Agency',
    category: 'video',
    vimeoId: '1165194020',
    featured: true,
  },
  {
    type: 'video',
    title: 'Vídeo promocional',
    client: 'Mercado',
    category: 'video',
    vimeoId: '1165193291',
    featured: true,
  },
  {
    type: 'video',
    title: 'Vídeo promocional',
    client: 'Mercado',
    category: 'video',
    vimeoId: '1165191745',
  },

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
