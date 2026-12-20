import githubIcon from '../assets/github.svg'
import linkedinIcon from '../assets/linkedin.svg'

function Footer({ id }) {
  return (
    <footer className="social" id={id}>
      <a
        aria-label="LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
        href="https://www.linkedin.com/in/kepa-perez/"
      >
        <img src={linkedinIcon} alt="LinkedIn" />
      </a>
      <a
        aria-label="GitHub"
        target="_blank"
        rel="noopener noreferrer"
        href="https://github.com/kepaperez"
      >
        <img src={githubIcon} alt="GitHub" />
      </a>
    </footer>
  )
}

export default Footer
