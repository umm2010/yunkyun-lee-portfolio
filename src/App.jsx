import { useEffect, useState } from 'react'
import sculptureImage from './assets/sculpture-01.jpg'
import './App.css'

const currentYear = new Date().getFullYear()

const works = [
  {
    id: '01',
    title: 'Untitled',
    image: sculptureImage,
    alt: 'A rough, pale stone-like sculpture with irregular branching forms, displayed in a gallery.',
  },
]

function Sculpture({ kind, image, alt }) {
  if (image) return <img className="art-photo" src={image} alt={alt} />

  return (
    <div className={`sculpture sculpture--${kind}`} aria-hidden="true">
      <span className="shape shape--one" />
      <span className="shape shape--two" />
      <span className="shape shape--three" />
    </div>
  )
}

function App() {
  const [activeWork, setActiveWork] = useState(null)

  useEffect(() => {
    document.body.style.overflow = activeWork ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [activeWork])

  return (
    <>
      <header className="nav">
        <a className="wordmark" href="#top" aria-label="Yunkyun Lee, back to top">
          YUNKYUN LEE
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow">Sculpture · Seoul / Worldwide</p>
          <h1 id="hero-title">
            Yunkyun
            <span>Lee</span>
          </h1>
          <div className="hero-note">
            <p>Objects that explore weight,<br />memory, and quiet tension.</p>
            <a className="circle-link" href="#work" aria-label="View selected work">
              <span>View work</span>
              <b>↓</b>
            </a>
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">Selected work</h2>
            <span className="work-count">01 / 01</span>
          </div>

          <div className="work-grid">
            {works.map((work) => (
              <button
                className="work-card work-card--featured"
                type="button"
                key={work.id}
                onClick={() => setActiveWork(work)}
                aria-label={`View ${work.title}`}
              >
                <div className={`art-frame${work.image ? ' art-frame--photo' : ''}`}>
                  <Sculpture kind={work.art} image={work.image} alt={work.alt} />
                  <span className="view-label">View project ↗</span>
                </div>
                <div className="work-meta">
                  <div>
                    <h3>{work.title}</h3>
                  </div>
                  {work.year && <span>{work.year}</span>}
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <p className="section-label">About</p>
          <div className="about-content">
            <h2 id="about-title">Yunkyun Lee is a sculptor. This portfolio gathers selected works and material explorations.</h2>
            <p>More about the artist’s practice will be added soon.</p>
          </div>
        </section>

      </main>

      <footer id="contact">
        <p className="section-label">Get in touch</p>
        <p className="email">Contact details coming soon</p>
        <div className="footer-bottom">
          <p>© {currentYear} Yunkyun Lee</p>
          <div>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>

      {activeWork && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={activeWork.title}>
          <button className="modal-backdrop" type="button" onClick={() => setActiveWork(null)} aria-label="Close project" />
          <article className="modal-panel">
            <button className="modal-close" type="button" onClick={() => setActiveWork(null)}>Close ×</button>
            <div className="modal-art">
              <Sculpture kind={activeWork.art} image={activeWork.image} alt={activeWork.alt} />
            </div>
            <div className="modal-info">
              {activeWork.year && <p>{activeWork.year}</p>}
              <h2>{activeWork.title}</h2>
              {activeWork.medium && <span>{activeWork.medium}</span>}
            </div>
          </article>
        </div>
      )}
    </>
  )
}

export default App
