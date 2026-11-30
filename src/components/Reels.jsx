import { videos } from '../data/videos';
import ReelTile from './ReelTile';
import './Reels.css';

export default function Reels() {
  if (!videos.length) return null;
  return (
    <section className="section reels" id="videos">
      <div className="container">
        <div className="reels__head" data-reveal>
          <p className="eyebrow eyebrow--light">Vídeos</p>
          <h2 className="section-title">Reels e produções</h2>
          <p>Toque no ícone de som para ouvir um vídeo. Só um toca com som de cada vez.</p>
        </div>
        <ul className="reels__list">
          {videos.map((v) => (
            <ReelTile key={v.vimeoId} video={v} />
          ))}
        </ul>
      </div>
    </section>
  );
}
