function Nav({ language, content, onLanguageChange }) {
  const otherLanguage = language === 'es' ? 'en' : 'es'

  return (
    <nav className="nav">
      <h1 className="logo">KEPA PÉREZ</h1>
      <ul className="nav__links">
        <li>
          <a href="#inicio">{content.home}</a>
        </li>
        <li>
          <a href="#proyectos">{content.projects}</a>
        </li>
        <li>
          <a href="#contacto">{content.contact}</a>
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
