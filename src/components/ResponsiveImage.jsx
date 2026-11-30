import { getImage } from '../lib/images';

/**
 * <picture> com AVIF + WebP em várias larguras.
 * - lazy loading por defeito (use priority para a imagem principal do topo)
 * - width/height explícitos para evitar saltos de layout
 */
export default function ResponsiveImage({
  folder = 'projects',
  file,
  alt = '',
  sizes = '100vw',
  priority = false,
  className,
  imgClassName,
}) {
  const picture = getImage(folder, file);
  if (!picture) return null;

  return (
    <picture className={className}>
      {Object.entries(picture.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        className={imgClassName}
        src={picture.img.src}
        width={picture.img.w}
        height={picture.img.h}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}
