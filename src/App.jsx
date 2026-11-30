import About from './components/About';
import Contact from './components/Contact';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import { useReveal } from './lib/useReveal';

export default function App() {
  useReveal();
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
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
