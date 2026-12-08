/**
 * Carrega e otimiza as imagens automaticamente no build.
 *
 * Qualquer imagem colocada nestas pastas fica disponível pelo nome do ficheiro.
 * O Vite gera versões AVIF + WebP em várias larguras, e o <ResponsiveImage>
 * escolhe a mais leve para cada ecrã.
 *
 * Nota: as opções do import.meta.glob têm de ser escritas literalmente
 * (o Vite lê-as no build), por isso não use variáveis aqui.
 */

const projectImages = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', {
  eager: true,
  query: { w: '360;720;1080', format: 'avif;webp', as: 'picture' },
  import: 'default',
});

// Galerias: src/assets/galleries/<pasta>/<ficheiro>
const galleryImages = import.meta.glob(
  '../assets/galleries/**/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}',
  {
    eager: true,
    query: { w: '480;960;1600', format: 'avif;webp', as: 'picture' },
    import: 'default',
  },
);

const profileImages = import.meta.glob('../assets/profile/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: { w: '400;700;1000', format: 'avif;webp', as: 'picture' },
  import: 'default',
});

// Fotos largas (fundos/banners): mais larguras para ecrãs grandes.
const backgroundImages = import.meta.glob('../assets/backgrounds/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: { w: '700;1200;1672', format: 'avif;webp', as: 'picture' },
  import: 'default',
});

const toolImages = import.meta.glob('../assets/tools/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: { w: '96', format: 'webp', as: 'picture' },
  import: 'default',
});

function indexBy(modules, keyFn) {
  return Object.fromEntries(Object.entries(modules).map(([path, mod]) => [keyFn(path), mod]));
}
const filename = (path) => path.split('/').pop();
const galleryKey = (path) => path.split('/assets/galleries/')[1];

const registry = {
  projects: indexBy(projectImages, filename),
  galleries: indexBy(galleryImages, galleryKey),
  profile: indexBy(profileImages, filename),
  backgrounds: indexBy(backgroundImages, filename),
  tools: indexBy(toolImages, filename),
};

/**
 * @param {'projects'|'galleries'|'profile'|'backgrounds'|'tools'} folder
 * @param {string} file  nome do ficheiro, ex.: "POST.v1.PKPRO.png"
 *                       (nas galerias inclui a subpasta: "editorial/capa.jpg")
 */
export function getImage(folder, file) {
  if (!file) return null;
  const picture = registry[folder]?.[file];
  if (!picture && import.meta.env.DEV) {
    console.warn(
      `[imagens] "${file}" não foi encontrado em src/assets/${folder}/. ` +
        'Confirme o nome do ficheiro (maiúsculas/minúsculas contam).',
    );
  }
  return picture ?? null;
}

/** Todas as imagens de uma galeria, por ordem alfabética do nome do ficheiro. */
export function listGallery(folderName) {
  const prefix = `${folderName}/`;
  return Object.keys(registry.galleries)
    .filter((k) => k.startsWith(prefix))
    .sort((a, b) => a.localeCompare(b, 'pt', { numeric: true }));
}
