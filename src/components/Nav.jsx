function Nav({ language, content, onLanguageChange }) {
  const otherLanguage = language === 'es' ? 'en' : 'es'

  return (
    <nav className="nav">
      <ul className="nav__links">
        <li>
          <a href="#inicio">{content.home}</a>
        </li>
        <li>
          <a href="#sobre-mi">{content.about}</a>
        </li>
        <li>
          <a href="#proyectos">{content.projects}</a>
        </li>
        <li>
          <a
            href="https://github.com/kepaperez"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub profile
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/kepa-perez/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn profile
          </a>
        </li>
        <li>
          <a
            href={`${import.meta.env.BASE_URL}${otherLanguage}`}
            lang={otherLanguage}
            aria-label={content.languageLabel}
            onClick={(event) => {
              event.preventDefault()
              onLanguageChange(otherLanguage)
            }}
          >
            {otherLanguage.toUpperCase()}
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default Nav
