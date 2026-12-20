import { useEffect, useState } from 'react'
import './App.css'
import profileImg from './assets/profile.jpg'

import Nav from './components/Nav'
import Project from './components/Project'
import Footer from './components/Footer'
import projects from './data/projects.json'
import translations from './data/translations'

function getLanguage() {
  const path = window.location.pathname.slice(import.meta.env.BASE_URL.length)
  return path.split('/')[0] === 'en' ? 'en' : 'es'
}

function App() {
  const [language, setLanguage] = useState(getLanguage)
  const content = translations[language]

  useEffect(() => {
    const handlePopState = () => setLanguage(getLanguage())
    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = content.pageTitle
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', content.pageDescription)
  }, [content.pageDescription, content.pageTitle, language])

  function changeLanguage(nextLanguage) {
    window.history.pushState({}, '', `${import.meta.env.BASE_URL}${nextLanguage}`)
    setLanguage(nextLanguage)
  }

  return (
    <div className="page">
      <header className="header">
        <Nav language={language} content={content.navigation} onLanguageChange={changeLanguage} />
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero__content">
            <p className="hero__subtitle">{content.hero.subtitle}</p>
            <p className="hero__tagline">{content.hero.tagline}</p>
            <p className="hero__description">{content.hero.description}</p>
            <p className="hero__description">
              {content.hero.currentWork}{' '}
              <a
                className="custom_link"
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.weareclickers.com/"
              >
                We Are Clickers
              </a>{' '}
              {content.hero.and}
            </p>
          </div>

          <img className="hero__image" src={profileImg} alt={content.hero.imageAlt} />
        </section>

        <section className="projects" id="proyectos">
          <h2>{content.projects}</h2>
          {projects.map((project) => (
            <Project
              key={project.title}
              {...project}
              alt={project.alt[language]}
              description={project.description[language]}
              role={project.role[language]}
              roleLabel={content.role}
            />
          ))}
        </section>
      </main>

      <Footer id="contacto" />
    </div>
  )
}

export default App
