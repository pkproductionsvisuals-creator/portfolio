import { ArrowRight } from './Icons';
import './CtaBanner.css';

export default function CtaBanner() {
  return (
    <section className="cta-wrap" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta" data-reveal>
          <span className="cta__shape cta__shape--a" aria-hidden="true" />
          <span className="cta__shape cta__shape--b" aria-hidden="true" />
          <div className="cta__text">
            <p className="eyebrow eyebrow--light">Vamos conversar</p>
            <h2 id="cta-title">Tem um projeto em mente?</h2>
            <p>
              Estou disponível para novas marcas, colaborações e projetos. Vamos criar algo que
              comunique e venda.
            </p>
          </div>
          <a href="#contacto" className="btn btn--primary">
            Fale comigo <ArrowRight width={18} height={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
