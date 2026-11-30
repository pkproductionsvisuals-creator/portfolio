import { useEffect, useRef, useState } from 'react';
import { releaseAudioFocus, setAudioFocus, useAudioFocus } from '../lib/audioFocus';
import { fetchVimeoThumbnail, vimeoBackgroundUrl } from '../lib/video';
import { Expand, VolumeOff, VolumeOn } from './Icons';
import ResponsiveImage from './ResponsiveImage';

/**
 * Vídeo do Vimeo que:
 * - só cria o player quando está perto do ecrã (poupa dados e CPU);
 * - toca sem som e em loop enquanto está visível, e pausa fora do ecrã;
 * - liga o som só neste vídeo (os outros ficam em silêncio).
 */
export default function ReelTile({ video }) {
  const { vimeoId } = video;
  const wrapRef = useRef(null);
  const iframeRef = useRef(null);
  const playerRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [thumb, setThumb] = useState(null);
  const audioId = useAudioFocus();
  const hasAudio = audioId === vimeoId;

  // Capa automática do Vimeo quando não há `poster`.
  useEffect(() => {
    if (video.poster) return undefined;
    let alive = true;
    fetchVimeoThumbnail(vimeoId).then((url) => alive && setThumb(url));
    return () => {
      alive = false;
    };
  }, [vimeoId, video.poster]);

  // Montar o player perto do ecrã; tocar só quando visível.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setMounted(true);
      setVisible(true);
      return undefined;
    }
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMounted(true);
          near.disconnect();
        }
      },
      { rootMargin: '400px 400px' },
    );
    const seen = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.35,
    });
    near.observe(el);
    seen.observe(el);
    return () => {
      near.disconnect();
      seen.disconnect();
    };
  }, []);

  // Ligar a API do Vimeo ao iframe (carregada só quando é precisa).
  useEffect(() => {
    if (!mounted || !iframeRef.current) return undefined;
    let cancelled = false;
    let player;
    const onVolume = async () => {
      const muted = await player.getMuted().catch(() => true);
      if (!muted) setAudioFocus(vimeoId);
      else releaseAudioFocus(vimeoId);
    };
    import('@vimeo/player').then(({ default: Player }) => {
      if (cancelled) return;
      player = new Player(iframeRef.current);
      playerRef.current = player;
      player.ready().then(() => !cancelled && setReady(true)).catch(() => {});
      // Se alguém ligar o som pelos controlos do próprio Vimeo, os outros calam-se.
      player.on('volumechange', onVolume);
    });
    return () => {
      cancelled = true;
      // Sem destroy(): removeria o iframe, que o React já gere.
      player?.off('volumechange', onVolume);
      playerRef.current = null;
      releaseAudioFocus(vimeoId);
    };
  }, [mounted, vimeoId]);

  useEffect(() => {
    const p = playerRef.current;
    if (!ready || !p) return;
    if (visible) p.play().catch(() => {});
    else p.pause().catch(() => {});
  }, [visible, ready]);

  useEffect(() => {
    const p = playerRef.current;
    if (!ready || !p) return;
    p.setMuted(!hasAudio).catch(() => {});
    if (hasAudio) {
      p.setVolume(1).catch(() => {});
      p.play().catch(() => {});
    }
  }, [hasAudio, ready]);

  const toggleSound = () => (hasAudio ? releaseAudioFocus(vimeoId) : setAudioFocus(vimeoId));
  const fullscreen = () => playerRef.current?.requestFullscreen().catch(() => {});

  return (
    <li className="reel" style={{ '--ratio': video.ratio ?? '9 / 16' }}>
      <div ref={wrapRef} className={`reel__frame ${ready ? 'is-ready' : ''}`}>
        <div className="reel__poster" aria-hidden="true">
          {video.poster ? (
            <ResponsiveImage file={video.poster} alt="" sizes="(max-width: 700px) 70vw, 300px" />
          ) : (
            thumb && <img src={thumb} alt="" loading="lazy" decoding="async" />
          )}
        </div>

        {mounted && (
          <iframe
            ref={iframeRef}
            src={vimeoBackgroundUrl(vimeoId)}
            title={video.title}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}

        <div className="reel__controls">
          <button
            type="button"
            className={`reel__btn ${hasAudio ? 'is-on' : ''}`}
            onClick={toggleSound}
            aria-pressed={hasAudio}
            aria-label={hasAudio ? `Desligar som: ${video.title}` : `Ligar som: ${video.title}`}
            disabled={!ready}
          >
            {hasAudio ? <VolumeOn width={18} height={18} /> : <VolumeOff width={18} height={18} />}
          </button>
          <button
            type="button"
            className="reel__btn"
            onClick={fullscreen}
            aria-label={`Ecrã inteiro: ${video.title}`}
            disabled={!ready}
          >
            <Expand width={18} height={18} />
          </button>
        </div>
      </div>
      <p className="reel__caption">
        <strong>{video.title}</strong>
        {video.client && <span>{video.client}</span>}
      </p>
    </li>
  );
}
