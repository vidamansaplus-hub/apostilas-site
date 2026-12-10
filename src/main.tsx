import React from 'react'
import ReactDOM from 'react-dom/client'
import content from '../content/site-content.json'
import './index.css'

function App() {
  return (
    <main className="container">
      <header>
        <h2>APOSTILAS</h2>
      </header>

      <section className="hero">
        <h1>{content.hero.title}</h1>
        <p className="developer">Lorenzo Bianchi</p>
        <p>{content.hero.subtitle}</p>
      </section>

      <section className="features">
        <h2>Conheça o aplicativo</h2>
        {content.features.map((feature, index) => (
          <article key={index}>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <footer>
        Portal independente do aplicativo APOSTILAS
      </footer>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
