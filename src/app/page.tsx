
"use client";

import { useState } from "react";

type Language = "pt" | "en";

const translations = {
  pt: {
    navigation: ["Início", "Percurso", "Sobre", "Projetos", "Contacto"],
    introduction: "GESTÃO · ANÁLISE FINANCEIRA · DATA ANALYTICS",
    greeting: "Olá, sou a Lídia.",
    headline: "Entre os negócios e os dados, encontro histórias que merecem ser analisadas.",
    description:
      "Licenciada em Gestão de Empresas, interessada em análise financeira, análise de dados e na forma como a informação pode apoiar melhores decisões.",
    explore: "Explorar projetos",
    aboutLink: "Conhecer o meu percurso",
    location: "PORTUGAL · DISPONÍVEL PARA NOVOS DESAFIOS",
        journeyLabel: "02 / PERCURSO",
    journeyTitle: "Uma jornada em construção.",
    journeyDescription:
      "Cada etapa representa uma oportunidade para aprender, explorar e transformar conhecimento em prática.",
    year2025Title: "A fundação",
    year2025Description:
      "Conclusão da Licenciatura em Gestão de Empresas.",
    year2026Title: "Construir e explorar",
    year2026Description:
      "Desenvolvimento do Financial Analysis App e do projeto Luxury Financial Analysis, aprofundando competências em análise financeira e de dados.",
    year2027Title: "O próximo capítulo",
    year2027Description:
      "Novos projetos, desafios profissionais e novas oportunidades de crescimento.",
    selected: "02 / PORTFÓLIO",
    projectsTitle: "Trabalho selecionado.",
    projectsDescription:
      "Projetos que refletem a minha curiosidade por números, empresas e análise de desempenho.",
    projectOne: "Luxury Financial Analysis",
    projectOneType: "ANÁLISE FINANCEIRA · 2020–2026",
    projectOneDescription:
      "Comparação do desempenho financeiro de empresas internacionais do setor do luxo.",
    projectTwo: "Financial Analysis App",
    projectTwoType: "PYTHON · STREAMLIT · SQL",
    projectTwoDescription:
      "Aplicação interativa para análise e visualização de informação financeira.",
    aboutTitle: "Um pouco sobre mim.",
    aboutDescription:
      "O meu percurso começou na Gestão de Empresas e levou-me progressivamente ao mundo da análise financeira e dos dados. Gosto de explorar relações entre indicadores, compreender o desempenho das organizações e transformar informação em conhecimento.",
    skillsTitle: "Ferramentas & competências",
    skills: ["Excel", "Python", "SQL", "Financial Analysis", "Data Analytics", "Statistics", "Data Visualization"],
    contactTitle: "Vamos conversar?",
    contactDescription:
      "Estou interessada em oportunidades onde possa continuar a aprender, analisar e contribuir.",
    contactButton: "Encontrar-me no LinkedIn",
    footer: "CONSTRUÍDO COM CURIOSIDADE E ATENÇÃO AO DETALHE.",
    backTop: "VOLTAR AO TOPO ↑",
  },
  en: {
    navigation: ["Home", "Journey", "About", "Projects", "Contact"],
    introduction: "BUSINESS · FINANCIAL ANALYSIS · DATA ANALYTICS",
    greeting: "Hello, I'm Lídia.",
    headline: "Between business and data, I find stories worth analysing.",
    description:
      "Business Management graduate interested in financial analysis, data analytics and how information can support better decisions.",
    explore: "Explore projects",
    aboutLink: "Discover my background",
    location: "PORTUGAL · OPEN TO NEW OPPORTUNITIES",
        journeyLabel: "02 / MY JOURNEY",
    journeyTitle: "A journey in progress.",
    journeyDescription:
      "Each stage represents an opportunity to learn, explore and turn knowledge into practice.",
    year2025Title: "The foundation",
    year2025Description:
      "Graduated with a Bachelor's Degree in Business Management.",
    year2026Title: "Building & exploring",
    year2026Description:
      "Developing the Financial Analysis App and the Luxury Financial Analysis project, while deepening financial and data analytics skills.",
    year2027Title: "The next chapter",
    year2027Description:
      "New projects, professional challenges and opportunities for growth.",
    selected: "02 / PORTFOLIO",
    projectsTitle: "Selected work.",
    projectsDescription:
      "Projects reflecting my curiosity about numbers, companies and business performance.",
    projectOne: "Luxury Financial Analysis",
    projectOneType: "FINANCIAL ANALYSIS · 2020–2026",
    projectOneDescription:
      "Financial performance comparison of international companies in the luxury sector.",
    projectTwo: "Financial Analysis App",
    projectTwoType: "PYTHON · STREAMLIT · SQL",
    projectTwoDescription:
      "An interactive application for financial analysis and data visualization.",
    aboutTitle: "A little about me.",
    aboutDescription:
      "My journey began in Business Management and gradually led me towards financial analysis and data. I enjoy exploring relationships between indicators, understanding business performance and turning information into knowledge.",
    skillsTitle: "Tools & skills",
    skills: ["Excel", "Python", "SQL", "Financial Analysis", "Data Analytics", "Statistics", "Data Visualization"],
    contactTitle: "Let's connect.",
    contactDescription:
      "I'm interested in opportunities where I can keep learning, analysing and contributing.",
    contactButton: "Find me on LinkedIn",
    footer: "BUILT WITH CURIOSITY AND ATTENTION TO DETAIL.",
    backTop: "BACK TO TOP ↑",
  },
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("pt");
  const t = translations[language];

  return (
    <main>
      <header className="site-header" id="top">
        <a className="wordmark" href="#top">
          LÍDIA<span>.</span>
        </a>

        <nav className="navigation">
          <a href="#top">{t.navigation[0]}</a>
          <a href="#journey">{t.navigation[1]}</a>
          <a href="#about">{t.navigation[2]}</a>
          <a href="#projects">{t.navigation[3]}</a>
          <a href="#contact">{t.navigation[4]}</a>
        </nav>

        <div className="language-switch" aria-label="Language selector">
          <button
            className={language === "pt" ? "active" : ""}
            onClick={() => setLanguage("pt")}
            aria-pressed={language === "pt"}
          >
            PT
          </button>
          <span>/</span>
          <button
            className={language === "en" ? "active" : ""}
            onClick={() => setLanguage("en")}
            aria-pressed={language === "en"}
          >
            EN
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-topline">
          <span>{t.introduction}</span>
          <span>PORTFOLIO — 2026</span>
        </div>

        <div className="hero-content">
          <p className="eyebrow">{t.greeting}</p>
          <h1>{t.headline}</h1>
          <p className="hero-description">{t.description}</p>

          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              {t.explore} ↗
            </a>
            <a className="text-link" href="#about">
              {t.aboutLink} →
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>{t.location}</span>
          <span>01 — 04</span>
        </div>
      </section>

            <section className="journey section" id="journey">
        <div className="section-heading">
          <span className="eyebrow">{t.journeyLabel}</span>
          <h2>{t.journeyTitle}</h2>
          <p>{t.journeyDescription}</p>
        </div>

        <div className="journey-timeline">
          <article className="journey-item year-2025">
            <div className="journey-year">
              <span>2025</span>
            </div>
            <div className="journey-content">
              <span className="journey-period">01 — FOUNDATION</span>
              <h3>{t.year2025Title}</h3>
              <p>{t.year2025Description}</p>
            </div>
          </article>

          <article className="journey-item year-2026">
            <div className="journey-year">
              <span>2026</span>
            </div>
            <div className="journey-content">
              <span className="journey-period">02 — DEVELOPMENT</span>
              <h3>{t.year2026Title}</h3>
              <p>{t.year2026Description}</p>
            </div>
          </article>

          <article className="journey-item year-2027">
            <div className="journey-year">
              <span>2027</span>
            </div>
            <div className="journey-content">
              <span className="journey-period">03 — WHAT'S NEXT</span>
              <h3>{t.year2027Title}</h3>
              <p>{t.year2027Description}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-heading">
          <span className="eyebrow">{t.selected}</span>
          <h2>{t.projectsTitle}</h2>
          <p>{t.projectsDescription}</p>
        </div>

        <div className="project-grid">
          <article className="project-card">
            <div className="project-visual visual-one">
              <div className="visual-label">LUXURY / FINANCE</div>
              <div className="visual-chart">
                <div className="chart-line" />
                <div className="chart-bars">
                  {[38, 57, 46, 75, 62, 90, 72].map((height, index) => (
                    <span key={index} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
              <span className="visual-year">2020 — 2026</span>
            </div>
            <div className="project-info">
              <div>
                <span className="project-type">{t.projectOneType}</span>
                <h3>{t.projectOne}</h3>
                <p>{t.projectOneDescription}</p>
              </div>
              <span className="project-number">01</span>
            </div>
          </article>

          <article className="project-card">
            <div className="project-visual visual-two">
              <div className="app-window">
                <div className="app-window-top">
                  <span>FINANCIAL ANALYSIS</span>
                  <span>● ● ●</span>
                </div>
                <div className="app-window-content">
                  <span className="app-caption">PERFORMANCE OVERVIEW</span>
                  <div className="app-metric-grid">
                    <div><small>ROA</small><strong>12.4%</strong></div>
                    <div><small>ROE</small><strong>18.7%</strong></div>
                  </div>
                  <div className="app-graph">
                    {[30, 55, 42, 75, 58, 88, 68, 96].map((height, index) => (
                      <span key={index} style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </div>
              </div>
              <span className="visual-year">PYTHON / STREAMLIT</span>
            </div>
            <div className="project-info">
              <div>
                <span className="project-type">{t.projectTwoType}</span>
                <h3>{t.projectTwo}</h3>
                <p>{t.projectTwoDescription}</p>
              </div>
              <span className="project-number">02</span>
            </div>
          </article>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-label">
          <span className="eyebrow">03 / ABOUT</span>
          <h2>{t.aboutTitle}</h2>
        </div>
        <div className="about-content">
          <p>{t.aboutDescription}</p>
          <div className="skills-block">
            <span className="eyebrow">{t.skillsTitle}</span>
            <div className="skills-list">
              {t.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <span className="eyebrow">04 / CONTACT</span>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactDescription}</p>
        <a
          className="button-primary"
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
        >
          {t.contactButton} ↗
        </a>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#top">LÍDIA<span>.</span></a>
        <span>{t.footer}</span>
        <a href="#top">{t.backTop}</a>
        <span>© 2026</span>
      </footer>
    </main>
  );
}

