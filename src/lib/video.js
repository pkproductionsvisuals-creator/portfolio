/** Miniatura do Vimeo, usada como capa enquanto o player carrega. */
const thumbCache = new Map();

export function fetchVimeoThumbnail(vimeoId) {
  if (!vimeoId) return Promise.resolve(null);
  if (thumbCache.has(vimeoId)) return thumbCache.get(vimeoId);

  const promise = fetch(
    `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(
      `https://vimeo.com/${vimeoId}`,
    )}&width=640`,
  )
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => data?.thumbnail_url ?? null)
    .catch(() => null);

  thumbCache.set(vimeoId, promise);
  return promise;
}

export function vimeoBackgroundUrl(vimeoId) {
  const params = new URLSearchParams({
    autoplay: '1',
    muted: '1',
    loop: '1',
    autopause: '0',
    playsinline: '1',
    dnt: '1',
    title: '0',
    byline: '0',
    portrait: '0',
    controls: '0',
  });
  return `https://player.vimeo.com/video/${vimeoId}?${params}`;
}
