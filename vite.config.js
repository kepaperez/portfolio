import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  base: '/portfolio/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    {
      name: 'github-pages-seo-pages',
      apply: 'build',
      async closeBundle() {
        const [indexTemplate, translationsModule, projectsModule] = await Promise.all([
          readFile('dist/index.html', 'utf8'),
          import('./src/data/translations.js'),
          import('./src/data/projects.json', { with: { type: 'json' } }),
        ])

        const translations = translationsModule.default
        const projects = projectsModule.default
        const escapeHtml = (value) => String(value)
          .replaceAll('&', '&amp;')
          .replaceAll('<', '&lt;')
          .replaceAll('>', '&gt;')
          .replaceAll('"', '&quot;')

        const pages = [
          { path: '', language: 'es', locale: 'es_ES' },
          { path: 'es', language: 'es', locale: 'es_ES' },
          { path: 'en', language: 'en', locale: 'en_US' },
        ]

        for (const { path, language, locale } of pages) {
          const content = translations[language]
          const projectMarkup = projects.map((project) => `
            <article>
              <h3>${escapeHtml(project.title)}</h3>
              <a href="${escapeHtml(project.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.title)}</a>
              <p>${escapeHtml(project.description[language])}</p>
              <p><strong>${escapeHtml(content.role)}</strong> ${escapeHtml(project.role[language])}</p>
              <ul>${project.tech[language].map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
            </article>`).join('')

          const staticMarkup = `
            <main>
              <header>
                <nav>
                  <a href="#inicio">${escapeHtml(content.navigation.home)}</a>
                  <a href="#proyectos">${escapeHtml(content.navigation.projects)}</a>
                  <a href="https://github.com/kepaperez" target="_blank" rel="noopener noreferrer">GitHub</a>
                  <a href="https://www.linkedin.com/in/kepa-perez/" target="_blank" rel="noopener noreferrer">Contact</a>
                </nav>
              </header>
              <section id="inicio">
                <h1><span>${escapeHtml(content.hero.name)}</span><span>${escapeHtml(content.hero.role)}</span></h1>
                <p>${escapeHtml(content.hero.tagline)}</p>
                <p>${escapeHtml(content.hero.description)}</p>
                <p>${escapeHtml(content.hero.currentWork)} <a href="https://www.weareclickers.com/" target="_blank" rel="noopener noreferrer">We Are Clickers</a></p>
                <img src="/portfolio/profile.jpg" alt="${escapeHtml(content.hero.imageAlt)}" width="420" height="443" />
              </section>
              <section id="proyectos"><h2>${escapeHtml(content.projects)}</h2>${projectMarkup}</section>
            </main>`

          const canonicalUrl = path
            ? `https://kepaperez.github.io/portfolio/${path}`
            : 'https://kepaperez.github.io/portfolio/'
          let page = indexTemplate
            .replace('<html lang="es">', `<html lang="${language}">`)
            .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(content.pageTitle)}</title>`)
            .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(content.pageDescription)}" />`)
            .replace(/<meta\s+property="og:locale"\s+content="[^"]*"\s*\/>/, `<meta property="og:locale" content="${locale}" />`)
            .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(content.pageTitle)}" />`)
            .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeHtml(content.pageDescription)}" />`)
            .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
            .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(content.pageTitle)}" />`)
            .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeHtml(content.pageDescription)}" />`)
            .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
            .replace(/<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/, `<link rel="alternate" hreflang="x-default" href="https://kepaperez.github.io/portfolio/" />`)
            .replace(/<div id="root"><\/div>/, `<div id="root">${staticMarkup}</div>`)

          if (path) {
            await mkdir(`dist/${path}`, { recursive: true })
            await writeFile(`dist/${path}/index.html`, page)
          } else {
            await writeFile('dist/index.html', page)
          }
        }

        await copyFile('dist/index.html', 'dist/404.html')
      },
    },
  ],
})
