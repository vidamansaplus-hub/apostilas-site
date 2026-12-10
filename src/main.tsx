import React from 'react'
import ReactDOM from 'react-dom/client'
import content from '../content/site-content.json'
import './index.css'

function App() {
  return (
    <main className="container">

      <header className="app-header">
        <h2>APOSTILAS</h2>
      </header>

      <section className="hero">

        <img
          className="app-logo"
          src={content.hero.logo}
          alt="Logo APOSTILAS"
        />

        <h1>{content.hero.title}</h1>

        <p className="developer">
          {content.hero.developer}
        </p>

        <p className="category">Educação</p>

        <p className="subtitle">
          {content.hero.subtitle}
        </p>

        <a
          className="download-button"
          href={content.hero.ctaLink}
        >
          {content.hero.ctaText}
        </a>

      </section>

      <section className="screenshots">

        <h2>Imagens do aplicativo</h2>

        <div className="screenshot-gallery">
          {content.screenshots.map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              loading="lazy"
            />
          ))}
        </div>

      </section>

      <section className="features">

        <h2>Sobre o aplicativo</h2>

        <div className="features-grid">
          {content.features.map((feature, index) => (
            <article className="feature-card" key={index}>

              <img
                src={feature.imageUrl}
                alt={feature.title}
                loading="lazy"
              />

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

            </article>
          ))}
        </div>

      </section>

      <section
        className="app-information"
        id="informacoes"
      >
        <h2>Informações do aplicativo</h2>
        <p>Nome: APOSTILAS</p>
        <p>Desenvolvedor: Lorenzo Bianchi</p>
        <p>Categoria: Educação</p>
        <p>Plataforma: Android</p>
      </section>

      <footer className="footer">
        Portal independente do aplicativo APOSTILAS
      </footer>

    </main>
  )
}

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
