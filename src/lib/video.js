/** Utilitários para vídeos do Vimeo, YouTube ou ficheiros locais. */

export function getEmbedUrl(project) {
  if (project.vimeoId) {
    return `https://player.vimeo.com/video/${project.vimeoId}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`;
  }
  if (project.youtubeId) {
    return `https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&rel=0`;
  }
  return null;
}

const thumbCache = new Map();

/** Capa automática quando o projeto não define `poster`. */
export async function fetchRemoteThumbnail(project) {
  if (project.youtubeId) {
    return `https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`;
  }
  if (!project.vimeoId) return null;
  if (thumbCache.has(project.vimeoId)) return thumbCache.get(project.vimeoId);

  const promise = fetch(
    `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(
      `https://vimeo.com/${project.vimeoId}`,
    )}&width=720`,
  )
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => data?.thumbnail_url ?? null)
    .catch(() => null);

  thumbCache.set(project.vimeoId, promise);
  return promise;
}
