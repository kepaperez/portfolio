import gongoLogo from '../assets/gongo-logo.svg'
import wiselLogo from '../assets/wisel-logo.svg'

const projectImages = {
  gongo: gongoLogo,
  wisel: wiselLogo,
}

function Project({ title, href, image, alt, description, role, roleLabel, tech, visitLabel }) {
  const imageUrl = projectImages[image] ?? null

  return (
    <article className="project">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={alt}
          className="project-image"
          width="380"
          height="100"
          loading="lazy"
        />
      )}
      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <a className="custom_link" target="_blank" rel="noopener noreferrer" href={href}>
          {visitLabel}: {title}
        </a>
        <p className="project-description">{description}</p>
        <p className="project-role">
          <strong>{roleLabel}</strong> {role}
        </p>
        <ul className="project-tech">
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default Project
