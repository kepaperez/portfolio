import { useEffect, useState } from 'react'
import './App.css'
import profileImg from './assets/profile.jpg'

import Nav from './components/Nav'
import Project from './components/Project'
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

    const absoluteBaseUrl = 'https://kepaperez.github.io/portfolio'
    const rootUrl = `${absoluteBaseUrl}/`
    const esUrl = `${absoluteBaseUrl}/es`
    const enUrl = `${absoluteBaseUrl}/en`
    const isRootPath =
      window.location.pathname.replace(/\/$/, '') ===
      import.meta.env.BASE_URL.replace(/\/$/, '')
    const currentUrl = isRootPath ? rootUrl : language === 'en' ? enUrl : esUrl

    const setMeta = (selector, attribute, value) => {
      const element = document.querySelector(selector)
      if (element) element.setAttribute(attribute, value)
    }

    setMeta('meta[name="description"]', 'content', content.pageDescription)
    setMeta('meta[property="og:locale"]', 'content', language === 'en' ? 'en_US' : 'es_ES')
    setMeta('meta[property="og:title"]', 'content', content.pageTitle)
    setMeta('meta[property="og:description"]', 'content', content.pageDescription)
    setMeta('meta[property="og:url"]', 'content', currentUrl)
    setMeta('meta[name="twitter:title"]', 'content', content.pageTitle)
    setMeta('meta[name="twitter:description"]', 'content', content.pageDescription)
    setMeta('link[rel="canonical"]', 'href', currentUrl)
    setMeta('link[hreflang="es"]', 'href', esUrl)
    setMeta('link[hreflang="en"]', 'href', enUrl)
    setMeta('link[hreflang="x-default"]', 'href', rootUrl)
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
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="hero-name">{content.hero.name}</span>
              <span className="hero-role">{content.hero.role}</span>
            </h1>
            <p className="hero-description">{content.hero.description}</p>
            <p className="hero-description">
              {content.hero.currentWork}{' '}
              <a
                className="custom_link"
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.weareclickers.com/"
              >
                We Are Clickers
              </a>
            </p>
          </div>

          <img
            className="hero-image"
            src={profileImg}
            alt={content.hero.imageAlt}
            width="420"
            height="443"
          />
        </section>

        <section className="projects" id="proyectos">
          <h2>{content.projects}</h2>
          {projects.map((project) => (
            <Project
              key={project.title}
              {...project}
              tech={project.tech[language]}
              alt={project.alt[language]}
              description={project.description[language]}
              role={project.role[language]}
              roleLabel={content.role}
              visitLabel={content.visitProject}
            />
          ))}
        </section>
      </main>
    </div>
  )
}

export default App
