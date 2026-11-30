/**
 * ─────────────────────────────────────────────────────────────
 *  GALERIAS: basta copiar imagens para a pasta e elas aparecem.
 * ─────────────────────────────────────────────────────────────
 * Cada galeria mostra TODAS as imagens de  src/assets/galleries/<folder>/
 * por ordem alfabética do nome do ficheiro (use 01-, 02-… para controlar a ordem).
 *
 * Legendas são opcionais: acrescente em `captions` pelo nome do ficheiro.
 *
 * Para criar uma galeria nova: crie a pasta e copie um bloco abaixo.
 * layout: 'grid' (cartões iguais 4:5) ou 'masonry' (mantém a proporção de cada foto).
 */

export const galleries = [
  {
    id: 'editorial',
    folder: 'editorial',
    eyebrow: 'Design Editorial',
    title: 'Design Editorial',
    description:
      'Folders, capas, menus e revistas, com atenção à hierarquia, tipografia e legibilidade.',
    layout: 'masonry',
    captions: {
      // 'menu-restaurante.jpg': { title: 'Menu', client: 'Restaurante X' },
    },
  },
  {
    id: 'streetculture',
    folder: 'streetculture',
    eyebrow: 'Fotografia',
    title: 'Streetculture Art & Photography',
    description: 'Arte urbana, cultura de rua e fotografia.',
    layout: 'masonry',
    captions: {},
  },
];
