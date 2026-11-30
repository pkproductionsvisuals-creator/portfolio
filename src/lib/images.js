/**
 * Carrega e otimiza as imagens automaticamente no build.
 *
 * Qualquer imagem colocada em src/assets/projects/ fica disponível pelo nome
 * do ficheiro (ex.: "meu-post.png"). O Vite gera versões AVIF + WebP em
 * várias larguras, e o <ResponsiveImage> escolhe a mais leve para cada ecrã.
 *
 * Nota: as opções do import.meta.glob têm de ser escritas literalmente
 * (o Vite lê-as no build), por isso não use variáveis aqui.
 */

const projectImages = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: { w: '360;720;1080', format: 'avif;webp', as: 'picture' },
  import: 'default',
});

const profileImages = import.meta.glob('../assets/profile/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: { w: '400;700;1000', format: 'avif;webp', as: 'picture' },
  import: 'default',
});

const toolImages = import.meta.glob('../assets/tools/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  query: { w: '96', format: 'webp', as: 'picture' },
  import: 'default',
});

function indexByFilename(modules) {
  return Object.fromEntries(
    Object.entries(modules).map(([path, mod]) => [path.split('/').pop(), mod]),
  );
}

const registry = {
  projects: indexByFilename(projectImages),
  profile: indexByFilename(profileImages),
  tools: indexByFilename(toolImages),
};

/**
 * @param {'projects'|'profile'|'tools'} folder
 * @param {string} filename  nome do ficheiro, ex.: "POST.v1.PKPRO.png"
 */
export function getImage(folder, filename) {
  if (!filename) return null;
  const picture = registry[folder]?.[filename];
  if (!picture && import.meta.env.DEV) {
    console.warn(
      `[imagens] "${filename}" não foi encontrado em src/assets/${folder}/. ` +
        'Confirme o nome do ficheiro (maiúsculas/minúsculas contam).',
    );
  }
  return picture ?? null;
}
