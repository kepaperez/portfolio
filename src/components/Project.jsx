function Project({ title, href, image, alt, description, role, roleLabel, tech }) {
  const imageUrl = image ? new URL(image, import.meta.url).href : null

  return (
    <article className="project">
      {imageUrl && <img src={imageUrl} alt={alt} className="project__image" />}
      <div className="project__content">
        <h3 className="project__title">{title}</h3>
        <a className="custom_link" target="_blank" rel="noopener noreferrer" href={href}>
          {href.replace(/^https?:\/\//, '')}
        </a>
        <p className="project__description">{description}</p>
        <p className="project__role">
          <strong>{roleLabel}</strong> {role}
        </p>
        <ul className="project__tech">
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default Project
