import { useEffect, useState } from 'react';
import { fetchRemoteThumbnail } from '../lib/video';
import ResponsiveImage from './ResponsiveImage';

/** Capa do vídeo: `poster` local otimizado, senão a miniatura do Vimeo/YouTube. */
export default function VideoPoster({ project, sizes }) {
  const [remote, setRemote] = useState(null);

  useEffect(() => {
    if (project.poster) return undefined;
    let alive = true;
    fetchRemoteThumbnail(project).then((url) => alive && setRemote(url));
    return () => {
      alive = false;
    };
  }, [project]);

  if (project.poster) {
    return <ResponsiveImage file={project.poster} alt="" sizes={sizes} />;
  }
  if (remote) {
    return <img src={remote} alt="" loading="lazy" decoding="async" width="720" height="405" />;
  }
  return <span className="video-fallback" aria-hidden="true" />;
}
