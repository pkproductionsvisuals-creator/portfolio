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
 *
 * GALERIA COM FILTROS (ex.: Fotografia)
 *   Cada filtro é uma subpasta:  src/assets/galleries/fotografia/<id>/
 *   Para adicionar fotos a "Natureza", copie-as para  .../fotografia/natureza/
 *   Para criar um filtro novo, crie a subpasta e acrescente { id, label } em `categories`.
 *   Filtros sem fotos ficam escondidos.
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
      '01-adega-catalogo-capa.jpg': { title: 'Catálogo de vinhos', client: "Adega d'Mindel" },
      '02-adega-catalogo-interior.jpg': { title: 'Catálogo de vinhos', client: "Adega d'Mindel" },
      '03-adega-catalogo-espumantes.jpg': { title: 'Catálogo de vinhos', client: "Adega d'Mindel" },
      '04-alvo-brochura.jpg': { title: 'Brochura', client: 'Alvo Agency' },
      '05-alliance-pasta.jpg': { title: 'Pasta institucional', client: 'Alliance Consult' },
      '06-pasta-institucional.jpg': { title: 'Pasta institucional' },
      '07-siga-cartoes.jpg': { title: 'Cartões de visita', client: 'SIGA' },
    },
  },
  {
    id: 'streetculture',
    folder: 'streetculture',
    eyebrow: 'Fotografia',
    title: 'Streetculture Art & Photography',
    description: 'Arte urbana, cultura de rua e fotografia.',
    layout: 'grid',
    captions: {
      '01-street-culture.jpg': { title: 'Street Culture' },
      '02-street-culture.jpg': { title: 'Street Culture' },
      '03-street-culture.jpg': { title: 'Street Culture' },
      '04-boat.jpg': { title: 'Me leve pelo oceano' },
      '05-bus.jpg': { title: 'Mas hoje vamos de Bus' },
    },
  },
  {
    id: 'fotografia',
    folder: 'fotografia',
    eyebrow: 'Fotografia',
    title: 'Fotografia',
    description: 'Retrato, gastronomia, hotelaria e natureza.',
    layout: 'masonry',
    categories: [
      { id: 'modelo', label: 'Modelo' },
      { id: 'natureza', label: 'Natureza' },
      { id: 'restaurante', label: 'Restaurante' },
      { id: 'esporte', label: 'Esporte' },
      { id: 'hotelaria', label: 'Hotelaria' },
    ],
    captions: {},
  },
];
