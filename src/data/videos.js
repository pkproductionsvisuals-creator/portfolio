/**
 * ─────────────────────────────────────────────────────────────
 *  VÍDEOS (secção "Vídeos"): só Vimeo.
 * ─────────────────────────────────────────────────────────────
 * Para adicionar, copie o número do link do Vimeo (vimeo.com/1251320239)
 * e acrescente uma linha. A ordem da lista é a ordem no site.
 *
 *   { vimeoId: '1251320239', title: 'Nome do vídeo', client: 'Cliente' }
 *
 * Opcional:
 *   poster  capa própria (ficheiro em src/assets/projects/) mostrada enquanto o vídeo carrega.
 *   ratio   proporção do vídeo; por defeito '9 / 16' (vertical, Reels). Use '16 / 9' para horizontal.
 *
 * Os vídeos tocam sozinhos, sem som e em loop, só enquanto estão visíveis no ecrã.
 * Ao ligar o som de um vídeo, o som dos outros desliga-se.
 */

export const videos = [
  { vimeoId: '1253570971', title: 'Kavala Fresk – Alou', client: 'Colaboração com Alvo Agency' },
  { vimeoId: '1253573651', title: 'Las Rochas', client: 'Colaboração com Alvo Agency' },
  { vimeoId: '1251320239', title: 'Reel', client: 'PK Productions' },
  { vimeoId: '1251320201', title: 'Animação de logótipo', client: 'PK Productions' },
  { vimeoId: '1251319575', title: 'Vídeo promocional', client: 'Hoscar Gym' },
  { vimeoId: '1165194020', title: 'Vídeo institucional', client: 'Alvo Agency' },
  { vimeoId: '1165193291', title: 'Vídeo promocional', client: 'Mercado' },
  { vimeoId: '1165191745', title: 'Vídeo promocional', client: 'Mercado' },
];
