import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Section } from './components/Section';
import { portfolioData } from './data/portfolio';

/**
 * Estrutura base do portfólio reunindo navegação, apresentação e seções estruturais.
 */
export function App() {
  const { profile, projects, skills, timeline, resumeUpdatedAt } =
    portfolioData;

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo principal
      </a>

      <Header authorName={profile.name} />

      <main id="conteudo">
        <section id="inicio" className="hero" aria-labelledby="inicio-title">
          <div className="container">
            <p className="hero-role">{profile.role}</p>
            <h1 id="inicio-title" className="hero-title">
              {profile.name}
            </h1>
            <p className="hero-summary">{profile.summary}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projetos">
                Ver projetos
              </a>
              <a className="btn btn-secondary" href="#contato">
                Contato
              </a>
            </div>
          </div>
        </section>

        <Section id="projetos" title="Projetos">
          <p className="section-placeholder">
            Área base para listagem de projetos ({projects.length} item(ns)
            cadastrado(s) em <code>src/data/portfolio.ts</code>).
          </p>
        </Section>

        <Section id="habilidades" title="Habilidades">
          <p className="section-placeholder">
            Área base para visualizador de competências ({skills.length}{' '}
            habilidade(s) cadastrada(s) em <code>src/data/portfolio.ts</code>).
          </p>
        </Section>

        <Section id="sobre" title="Sobre">
          <p className="section-placeholder">
            Área base para formação e trajetória ({timeline.length} registro(s)
            em <code>src/data/portfolio.ts</code>).
          </p>
        </Section>

        <Section id="curriculo" title="Currículo">
          <p className="section-placeholder">
            Área base para visualização e download do currículo em PDF
            (atualização: {resumeUpdatedAt}).
          </p>
        </Section>

        <Section id="contato" title="Contato">
          <p className="section-placeholder">
            Área base para formulário de contato e canais diretos (
            {profile.email}).
          </p>
        </Section>
      </main>

      <Footer profile={profile} />
    </>
  );
}

export default App;
