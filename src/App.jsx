import { useState } from 'react';

const ArrowUpRight = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
    <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Pin = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
    <path d="M16 8.3c0 4.1-6 9.2-6 9.2S4 12.4 4 8.3a6 6 0 1 1 12 0Z" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

function TechIcon({ name }) {
  if (name === 'JavaScript') return (
    <svg aria-hidden="true" viewBox="0 0 34 34">
      <rect x="2" y="2" width="30" height="30" rx="3" fill="currentColor" />
      <text x="17" y="25" textAnchor="middle" fill="#171717" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="700">JS</text>
    </svg>
  );
  if (name === 'HTML') return (
    <svg aria-hidden="true" viewBox="0 0 34 34">
      <path fill="currentColor" d="M5 3h24l-2.2 24.5L17 31 7.2 27.5 5 3Z" />
      <path fill="#111923" d="M10 9h14l-.3 3H13.4l.3 3h9.7l-.8 7.5-5.6 1.8-5.6-1.8-.4-4h3.2l.2 1.7 2.6.8 2.7-.8.3-2.3h-9.6L10 9Z" />
    </svg>
  );
  if (name === 'CSS') return (
    <svg aria-hidden="true" viewBox="0 0 34 34">
      <path fill="currentColor" d="M5 3h24l-2.2 24.5L17 31 7.2 27.5 5 3Z" />
      <path fill="#111923" d="M10 9h14l-.3 3H13.4l.2 2.6h9.8l-.9 8-5.5 1.8-5.6-1.8-.4-4h3.2l.2 1.7 2.6.8 2.7-.8.3-2.7h-9.7L10 9Z" />
    </svg>
  );
  if (name === 'React') return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.7">
      <ellipse cx="18" cy="18" rx="15" ry="5.8" />
      <ellipse cx="18" cy="18" rx="15" ry="5.8" transform="rotate(60 18 18)" />
      <ellipse cx="18" cy="18" rx="15" ry="5.8" transform="rotate(120 18 18)" />
      <circle cx="18" cy="18" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  );
  return (
    <svg aria-hidden="true" viewBox="0 0 38 34" fill="none">
      <path d="m19 2 14 8v14l-14 8L5 24V10l14-8Z" stroke="currentColor" strokeWidth="2" />
      <text x="19" y="21" textAnchor="middle" fill="currentColor" fontFamily="DM Sans, sans-serif" fontSize="8" fontWeight="700">node</text>
    </svg>
  );
}

function App() {
  const [showContact, setShowContact] = useState(false);

  return (
    <main>
      <nav className="topbar" aria-label="Navegação principal">
        <a className="brand" href="#inicio" aria-label="Gustavo Silva, início">
          <span className="brand-mark">&lt;/&gt;</span>
          <span className="brand-name">Gustavo Silva</span>
        </a>
        <div className="nav-links">
          <a href="#sobre">Sobre</a>
          <a href="#formacao">Formação</a>
          <a href="#tecnologias">Tecnologias</a>
          <a href="#projetos">Projetos</a>
          <a className="nav-contact" href="#contato">Contato <ArrowUpRight /></a>
        </div>
      </nav>

      <section className="hero wrap" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> DISPONÍVEL PARA OPORTUNIDADES</p>
          <h1>Olá, sou<br /><span>Gustavo Silva.</span></h1>
          <p className="hero-role">Desenvolvimento de Sistemas <span className="role-line" /></p>
          <p className="hero-intro">
            Formado em Desenvolvimento de Sistemas e pronto para começar minha trajetória na área de tecnologia.
          </p>
          <div className="hero-actions">
            <button
              className="button button-primary"
              type="button"
              onClick={() => setShowContact((visible) => !visible)}
              aria-expanded={showContact}
              aria-controls="contact-reveal"
            >
              Vamos conversar <ArrowUpRight />
            </button>
            <a className="text-link" href="https://github.com/GuhXdev" target="_blank" rel="noreferrer">Ver GitHub <ArrowUpRight /></a>
          </div>
          {showContact && (
            <div className="contact-reveal" id="contact-reveal" aria-live="polite">
              <span className="reveal-label"><i /> CANAL DIRETO</span>
              <span className="reveal-number">(38) 91163-461</span>
              <a className="whatsapp-link" href="https://wa.me/553891163461" target="_blank" rel="noreferrer">
                <span className="whatsapp-mark">WA</span> Chamar no WhatsApp <ArrowUpRight />
              </a>
            </div>
          )}
          <p className="location"><Pin /> Montes Claros, Minas Gerais</p>
        </div>

        <div className="hero-art" aria-label="Monograma G em destaque">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-glow" />
          <div className="art-card">
            <span className="art-card-label">PORTFÓLIO · 2026</span>
            <span className="art-letter">&lt;/&gt;</span>
            <span className="art-card-bottom">TECNOLOGIA <i /> DESENVOLVIMENTO</span>
          </div>
          <span className="art-index">01 <span>/</span> 03</span>
        </div>
        <a className="scroll-cue" href="#sobre"><span /> Role para explorar</a>
      </section>

      <section className="intro-strip" id="sobre">
        <div className="wrap strip-inner">
          <p className="section-kicker">01 / SOBRE</p>
          <div className="strip-copy">
            <h2>Começando com propósito.<br /><span>Crescendo a cada desafio.</span></h2>
            <p>Busco uma oportunidade para aplicar o que aprendi em Desenvolvimento de Sistemas, colaborar com uma equipe e seguir evoluindo profissionalmente.</p>
          </div>
          <div className="strip-note"><span className="note-mark">↗</span><span>PRONTO PARA<br />O PRÓXIMO PASSO</span></div>
        </div>
      </section>

      <section className="wrap details" id="formacao">
        <div className="section-heading">
          <p className="section-kicker">02 / TRAJETÓRIA</p>
          <h2>Uma base para<br /><span>seguir em frente.</span></h2>
        </div>
        <div className="detail-cards">
          <article className="detail-card education-card">
            <span className="card-number">01</span>
            <span className="card-icon">✳</span>
            <p className="card-label">FORMAÇÃO</p>
            <h3>Desenvolvimento<br />de Sistemas</h3>
            <p className="card-description">Formação concluída. Conhecimentos prontos para serem colocados em prática.</p>
            <span className="card-status"><i /> Concluído</span>
          </article>
          <article className="detail-card school-card">
            <span className="card-number">02</span>
            <span className="card-icon">◌</span>
            <p className="card-label">EDUCAÇÃO</p>
            <h3>Ensino Médio</h3>
            <p className="card-description">Ensino médio completo.</p>
            <span className="card-status"><i /> Concluído</span>
          </article>
          <article className="detail-card next-card">
            <span className="card-number">03</span>
            <span className="card-icon">↗</span>
            <p className="card-label">PRÓXIMO CAPÍTULO</p>
            <h3>Primeira oportunidade<br />em tecnologia</h3>
            <p className="card-description">Motivado para aprender, contribuir com a equipe e crescer na área.</p>
            <a className="card-link" href="#contato">Entre em contato <ArrowUpRight /></a>
          </article>
        </div>
      </section>

      <section className="wrap tech-section" id="tecnologias">
        <div className="tech-heading">
          <p className="section-kicker">03 / TECNOLOGIAS</p>
          <h2>Ferramentas com que<br /><span>já trabalhei.</span></h2>
        </div>
        <div className="tech-grid">
          <article className="tech-item"><span className="tech-symbol symbol-js"><TechIcon name="JavaScript" /></span><span className="tech-name">JavaScript</span><span className="tech-type">LINGUAGEM</span></article>
          <article className="tech-item"><span className="tech-symbol symbol-html"><TechIcon name="HTML" /></span><span className="tech-name">HTML</span><span className="tech-type">MARCAÇÃO</span></article>
          <article className="tech-item"><span className="tech-symbol symbol-css"><TechIcon name="CSS" /></span><span className="tech-name">CSS</span><span className="tech-type">ESTILIZAÇÃO</span></article>
          <article className="tech-item"><span className="tech-symbol symbol-react"><TechIcon name="React" /></span><span className="tech-name">React</span><span className="tech-type">INTERFACES</span></article>
          <article className="tech-item"><span className="tech-symbol symbol-node"><TechIcon name="Node.js" /></span><span className="tech-name">Node.js</span><span className="tech-type">BACK END</span></article>
        </div>
      </section>

      <section className="wrap projects-section" id="projetos">
        <div className="projects-heading">
          <p className="section-kicker">04 / PROJETO</p>
          <h2>Trabalho de conclusão<br /><span>de curso.</span></h2>
        </div>
        <article className="project-card">
          <div className="project-mark" aria-hidden="true">
            <svg viewBox="0 0 28 24" fill="none">
              <path d="M3 4h22M3 12h22M3 20h22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="project-copy">
            <p className="project-label">TCC · PROJETO ACADÊMICO</p>
            <h3>Menu Go Orpin</h3>
            <p>Projeto desenvolvido como Trabalho de Conclusão de Curso.</p>
          </div>
          <a className="project-link" href="https://menu-go-orpin.vercel.app/" target="_blank" rel="noreferrer">
            <span>VISITAR PROJETO</span><ArrowUpRight />
          </a>
          <a className="project-url" href="https://menu-go-orpin.vercel.app/" target="_blank" rel="noreferrer">menu-go-orpin.vercel.app</a>
        </article>
      </section>

      <section className="contact-section" id="contato">
        <div className="wrap contact-inner">
          <div>
            <p className="section-kicker">05 / CONTATO</p>
            <h2>Vamos construir<br /><span>o próximo passo?</span></h2>
            <p className="contact-subtitle">Estou aberto a conversar sobre oportunidades na área de tecnologia.</p>
          </div>
          <div className="contact-links">
            <a href="mailto:gustavops7879@gmail.com"><span>E-MAIL</span><strong>gustavops7879@gmail.com</strong><ArrowUpRight /></a>
            <a href="tel:+553891163461"><span>TELEFONE / WHATSAPP</span><strong>(38) 91163-461</strong><ArrowUpRight /></a>
            <a href="https://github.com/GuhXdev" target="_blank" rel="noreferrer"><span>GITHUB</span><strong>github.com/GuhXdev</strong><ArrowUpRight /></a>
          </div>
        </div>
      </section>

      <footer className="wrap footer">
        <a className="brand" href="#inicio"><span className="brand-mark">&lt;/&gt;</span><span className="brand-name">Gustavo Silva</span></a>
        <span>Montes Claros, MG · {new Date().getFullYear()}</span>
        <a href="#inicio" className="back-top">VOLTAR AO TOPO ↑</a>
      </footer>
    </main>
  );
}

export default App;
