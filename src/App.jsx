import About from './components/About';
import Contact from './components/Contact';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Reels from './components/Reels';
import Services from './components/Services';
import { useEffect } from 'react';
import { galleries } from './data/galleries';
import { useReveal } from './lib/useReveal';

export default function App() {
  useReveal();

  // Links diretos (ex.: site.com/#videos) só funcionam depois de o React desenhar a página.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Saltar para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <Reels />
        {galleries.map((g, i) => (
          <Gallery key={g.id} gallery={g} tone={i % 2 ? 'soft' : 'light'} />
        ))}
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
